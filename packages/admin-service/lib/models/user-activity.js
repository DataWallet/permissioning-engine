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
    userId: row.user_id || row.r_user_id,
    companyId: row.company_id || row.r_company_id,
    correlationId: row.correlation_id || row.r_correlation_id,
    action: row.action || row.r_action,
    dataPointGroupIds: row.data_point_group_ids || row.r_data_point_group_ids,
    lookupData: row.lookup_data || row.r_lookup_data,
    metadata: row.metadata || row.r_metadata,
    createdAt: row.created_at || row.r_created_at,
    updatedAt: row.updated_at || row.r_updated_at,
    error: row.error || row.r_error,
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
    userId: row.user_id || row.c_user_id,
    companyId: row.company_id || row.c_company_id,
    correlationId: row.correlation_id || row.c_correlation_id,
    useCaseId: row.use_case_id || row.c_use_case_id,
    optIn: row.opt_in || row.c_opt_in,
    metadata: row.metadata || row.c_metadata,
    createdAt: row.created_at || row.c_created_at,
    updatedAt: row.updated_at || row.c_updated_at,
    error: row.error || row.c_error,
  };
};

function toRowName(property) {
  return escapeString(snakeCase(property));
}
export async function getUserActivity({
  companyId,
  userId,
  limit,
  page,
  sort,
  desc,
}) {
  let queryString = `
    SELECT
      r.correlation_id as r_correlation_id,
      r.user_id as r_user_id,
      r.company_id as r_company_id,
      r.created_at as r_created_at,
      r.updated_at as r_updated_at,
      r.action as r_action,
      r.data_point_group_ids as r_data_point_group_ids,
      r.lookup_data as r_lookup_data,
      r.error as r_error,
      r.metadata as r_metadata,
      c.correlation_id as c_correlation_id,
      c.user_id as c_user_id,
      c.company_id as c_company_id,
      c.created_at as c_created_at,
      c.updated_at as c_updated_at,
      c.use_case_id as c_use_case_id,
      c.opt_in as c_opt_in,
      c.error as c_error,
      c.metadata as c_metadata
    FROM ${postgresSchema}user_choices c
      FULL OUTER JOIN ${postgresSchema}user_requests r
      ON c.correlation_id = r.correlation_id
    WHERE c.company_id = $1
      OR r.company_id = $1`;
  const values = [companyId];

  if (userId) {
    queryString += `
      AND user_id = $${values.length + 1}`;
    values.push(userId);
  }

  if (sort) {
    queryString += `
      ORDER BY c.${toRowName(sort)} ${desc ? 'DESC' : 'ASC'}`;
  }

  if (page && limit) {
    queryString += `
      LIMIT $${values.length + 1}`;
    values.push(limit);
    queryString += `
      OFFSET $${values.length + 1}`;
    values.push(limit * page);
  }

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
