import snakeCase from 'lodash/snakeCase';
import {string as escapeString} from 'pg-escape';

import {query} from '@datawallet/common/node/postgres/query';
import {insert} from '@datawallet/common/node/postgres/insert';
import {STATUSES} from '@datawallet/constants/cosmos';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 *  userId: string
 *  companyId: string
 *  correlationId: string
 *  action: string
 *  status: import('@datawallet/constants/cosmos').Status
 *  dataPointGroupIds?: string[]
 *  lookupData?: {[x: string]: object}
 *  metadata?: {[x: string]: string}
 *  createdAt: number
 *  updatedAt?: number
 *  error?: string
 *  txHash: string
 * }} CustomerRequest
 *
 * @returns {CustomerRequest}
 */
const customerRequest = row => {
  if (!row) {
    return null;
  }

  return {
    userId: row.user_id,
    companyId: row.company_id,
    correlationId: row.correlation_id,
    action: row.action,
    status: row.status,
    dataPointGroupIds: row.data_point_group_ids,
    lookupData: row.lookup_data,
    metadata: row.metadata,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    error: row.error,
    txHash: row.tx_hash,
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
 *  txHash: string
 * }} CustomerChoice
 *
 * @returns {CustomerChoice}
 */
const customerChoice = row => {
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
    txHash: row.tx_hash,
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
  const values = [companyId];

  let queryString = `
    SELECT
      c.correlation_id,
      c.user_id,
      c.company_id,
      c.created_at,
      c.updated_at,
      c.error,
      c.metadata,
      NULL as action,
      NULL as data_point_group_ids,
      NULL as lookup_data,
      c.use_case_id,
      c.opt_in,
      c.tx_hash
      FROM admin_service.customer_choices c
      WHERE c.company_id = $1
      ${userId ? `AND c.user_id = $${values.length + 1}` : ''}
    UNION ALL
      SELECT
      r.correlation_id,
      r.user_id,
      r.company_id,
      r.created_at,
      r.updated_at,
      r.error,
      r.metadata,
      r.action,
      r.data_point_group_ids,
      r.lookup_data,
      NULL as use_case_id,
      NULL as opt_in,
      r.tx_hash
      FROM admin_service.customer_requests r
      WHERE r.company_id = $1
      ${userId ? `AND r.user_id = $${values.length + 1}` : ''}
`;
  if (userId) {
    values.push(userId);
  }

  if (sort) {
    queryString += `
      ORDER BY ${escapeString(snakeCase(sort))} ${desc ? 'DESC' : 'ASC'}`;
  }

  queryString += `
    LIMIT $${values.length + 1}`;
  values.push(limit);
  queryString += `
    OFFSET $${values.length + 1}`;
  values.push(limit * page);

  const result = await query(queryString, values);
  return result.rows.map(row =>
    row.use_case_id ? customerChoice(row) : customerRequest(row),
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
 *  txHash: string,
 *  createdAt?: Date
 *  status?: import('@datawallet/constants/cosmos').Status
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
  txHash,
  createdAt = new Date(),
  status = STATUSES.PENDING,
}) {
  const {queryString, values} = insert(`${postgresSchema}customer_requests`, {
    userId,
    companyId,
    correlationId,
    action,
    dataPointGroupIds,
    lookupData,
    metadata,
    status,
    createdAt,
    txHash,
  });
  const result = await query(queryString, values);
  return customerRequest(result.rows[0]);
}

/**
 * @param {{
 *  userId: string,
 *  companyId: string,
 *  correlationId: string,
 *  useCaseId: string,
 *  optIn: boolean,
 *  metadata?: {[x: string]: string},
 *  txHash: string
 * }} options
 */
export async function createChoice({
  userId,
  companyId,
  correlationId,
  useCaseId,
  optIn,
  metadata = {},
  txHash,
}) {
  const {queryString, values} = insert(`${postgresSchema}customer_choices`, {
    userId,
    companyId,
    correlationId,
    useCaseId,
    optIn,
    metadata,
    txHash,
    createdAt: new Date(),
  });
  const result = await query(queryString, values);
  return customerChoice(result.rows[0]);
}

export async function updateChoice({correlationId, error, metadata}) {
  await query(
    `UPDATE ${postgresSchema}customer_choices
    SET updated_at = $1, error = $2, metadata = $3
    WHERE correlation_id = $4`,
    [new Date(), error, metadata, correlationId],
  );
}

export async function updateRequest({correlationId, status, error, metadata}) {
  await query(
    `UPDATE ${postgresSchema}customer_requests
    SET updated_at = $1, error = $2, metadata = $3, status = $4
    WHERE correlation_id = $5`,
    [new Date(), error, metadata, status, correlationId],
  );
}
