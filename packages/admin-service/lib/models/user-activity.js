import snakeCase from 'lodash/snakeCase';
import {string as escapeString} from 'pg-escape';

import {query} from '@datawallet/common/node/postgres/query';
import {insert} from '@datawallet/common/node/postgres/insert';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 *  userId: string,
 *  companyId: string,
 *  correlationId: string,
 *  action: string,
 *  dataPointGroupIds?: [string],
 *  lookupData?: {[x: string]: object},
 *  metadata?: {[x: string]: string},
 *  createdAt: number,
 *  updatedAt?: number,
 *  error?: string
 * }} UserRequest
 *
 * @returns {UserRequest}
 */
const userRequest = row => {
  if (!row) {
    return null;
  }

  return {
    userId: row.user_id,
    companyId: row.company_id,
    correlationId: row.correlation_id,
    action: row.action,
    dataPointGroupIds: row.data_point_group_ids,
    lookupData: row.lookup_data,
    metadata: row.metadata,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    error: row.error,
  };
};

/**
 *
 * @typedef {{
 *  userId: string,
 *  companyId: string,
 *  correlationId: string,
 *  useCaseId?: string,
 *  optIn?: boolean,
 *  metadata?: {[x: string]: string},
 *  createdAt: number,
 *  updatedAt?: number,
 *  error?: string,
 * }} UserChoice
 *
 * @returns {UserChoice}
 */
const userChoice = row => {
  if (!row) {
    return null;
  }

  return {
    userId: row.user_id,
    companyId: row.company_id,
    correlationId: row.correlation_id,
    useCaseId: row.use_case_id,
    optIn: row.opt_in,
    metadata: row.metadata,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    error: row.error,
  };
};

export async function getUserActivity({
  companyId,
  userId,
  limit = 100,
  page = 0,
  sort,
  desc,
}) {
  let queryString = `
    SELECT
      COALESCE (r.correlation_id, c.correlation_id) AS correlation_id,
      COALESCE (r.user_id, c.user_id) AS user_id,
      COALESCE (r.company_id, c.company_id) AS company_id,
      COALESCE (r.created_at, c.created_at) AS created_at,
      COALESCE (r.updated_at, c.created_at) AS updated_at,
      COALESCE (r.error, c.error) AS error,
      COALESCE (r.metadata, c.metadata) AS metadata,
      r.action,
      r.data_point_group_ids,
      r.lookup_data,
      c.use_case_id,
      c.opt_in
    FROM ${postgresSchema}user_choices c
      FULL OUTER JOIN ${postgresSchema}user_requests r
      ON c.correlation_id = r.correlation_id
    WHERE COALESCE (
      c.company_id,
      r.company_id
    ) = $1`;
  const values = [companyId];

  if (userId) {
    queryString += `
      AND user_id = $${values.length + 1}`;
    values.push(userId);
  }

  if (sort) {
    queryString += `
      ORDER BY COALESCE (
        r.${escapeString(snakeCase(sort))},
        c.${escapeString(snakeCase(sort))}
      ) ${desc ? 'DESC' : 'ASC'}`;
  }

  queryString += `
    LIMIT $${values.length + 1}`;
  values.push(limit);
  queryString += `
    OFFSET $${values.length + 1}`;
  values.push(limit * page);

  const result = await query(queryString, values);
  return result.rows.map(row =>
    row.c_use_case_id ? userChoice(row) : userRequest(row),
  );
}

/**
 * @param {{
 *  userId: string,
 *  companyId: string,
 *  correlationId: string,
 *  action: string,
 *  dataPointGroupIds?: string[],
 *  lookupData?: {[x: string]: object},
 *  metadata?: {[x: string]: string},
 * }} options
 */
export async function createRequest({
  userId,
  companyId,
  correlationId,
  action,
  dataPointGroupIds,
  lookupData,
  metadata = {},
}) {
  const [queryString, values] = insert(`${postgresSchema}user_requests`, {
    userId,
    companyId,
    correlationId,
    action,
    dataPointGroupIds,
    lookupData,
    metadata,
    createdAt: new Date(),
  });
  const result = await query(queryString, values);
  return userRequest(result.rows[0]);
}

/**
 * @param {{
 *  userId: string,
 *  companyId: string,
 *  correlationId: string,
 *  useCaseId: string,
 *  optIn: boolean,
 *  metadata?: {[x: string]: string},
 * }} options
 */
export async function createChoice({
  userId,
  companyId,
  correlationId,
  useCaseId,
  optIn,
  metadata = {},
}) {
  const [queryString, values] = insert(`${postgresSchema}user_choices`, {
    userId,
    companyId,
    correlationId,
    useCaseId,
    optIn,
    metadata,
    createdAt: new Date(),
  });
  const result = await query(queryString, values);
  return userChoice(result.rows[0]);
}

export async function updateChoice({correlationId, error, metadata}) {
  await query(
    `UPDATE ${postgresSchema}user_choices
    SET updated_at = $1, error = $2, metadata = $3
    WHERE correlation_id = $4`,
    [new Date(), error, metadata, correlationId],
  );
}

export async function updateRequest({correlationId, status, error, metadata}) {
  await query(
    `UPDATE ${postgresSchema}user_requests
    SET updated_at = $1, error = $2, metadata = $3, status = $4
    WHERE correlation_id = $5`,
    [new Date(), error, metadata, status, correlationId],
  );
}
