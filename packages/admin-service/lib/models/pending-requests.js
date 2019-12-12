import snakeCase from 'lodash/snakeCase';
import {string as escapeString} from 'pg-escape';

import {query} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 *  externalId: string,
 *  requestId: string,
 *  userId: string,
 *  companyId: string,
 *  correlationId: string,
 *  serviceName: string,
 *  useCaseId?: string,
 *  optIn?: boolean,
 *  action: string,
 *  dataPointGroupIds?: [string],
 *  lookupData?: {[x: string]: object},
 *  metadata?: {[x: string]: string},
 *  createdAt: number,
 *  updatedAt?: number,
 *  status: string
 * }} PendingRequest
 *
 * @returns {PendingRequest}
 */
const pendingRequest = row => {
  if (!row) {
    return null;
  }

  return {
    externalId: row.external_id,
    requestId: row.request_id,
    userId: row.user_id,
    companyId: row.company_id,
    correlationId: row.correlation_id,
    serviceName: row.service_name,
    useCaseId: row.use_case_id,
    optIn: row.opt_in,
    action: row.action,
    dataPointGroupIds: row.data_point_group_ids,
    lookupData: row.lookup_data,
    metadata: row.metadata,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    status: row.status,
  };
};

export async function get(externalId) {
  const result = await query(
    `
    SELECT *
    FROM ${postgresSchema}pending_requests
    WHERE external_id=$1
    `,
    [externalId],
  );
  return pendingRequest(result.rows[0]);
}

function toRowName(property) {
  return escapeString(snakeCase(property));
}
export async function getWithFilters({
  companyId,
  userId,
  limit,
  page,
  sort,
  desc,
}) {
  let queryString = `SELECT *
    FROM ${postgresSchema}pending_requests
    WHERE company_id = $1`;
  const values = [companyId];

  if (userId) {
    queryString += `
      AND user_id = $${values.length + 1}`;
    values.push(userId);
  }

  if (sort) {
    queryString += `
      ORDER BY ${toRowName(sort)} ${desc ? 'DESC' : 'ASC'}`;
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
  return result.rows.map(pendingRequest);
}

export async function getByRequestId(id) {
  const result = await query(
    `
    SELECT *
    FROM ${postgresSchema}pending_requests
    WHERE request_id=$1
    `,
    [id],
  );
  return pendingRequest(result.rows[0]);
}

/**
 * @param {{
 *  externalId: string,
 *  requestId: string,
 *  userId: string,
 *  companyId: string,
 *  correlationId: string,
 *  serviceName: string,
 *  useCaseId?: string,
 *  optIn?: boolean,
 *  action?: string,
 *  dataPointGroupIds?: string[],
 *  lookupData?: {[x: string]: object},
 *  metadata?: {[x: string]: string},
 * }} options
 */
export async function create({
  externalId,
  requestId,
  userId,
  companyId,
  correlationId,
  serviceName,
  useCaseId,
  optIn,
  action,
  dataPointGroupIds,
  lookupData,
  metadata,
}) {
  const result = await query(
    `INSERT INTO ${postgresSchema}pending_requests
    (
      external_id,
      request_id,
      user_id,
      company_id,
      correlation_id,
      service_name,
      use_case_id,
      opt_in,
      action,
      data_point_group_ids,
      lookup_data,
      metadata,
      created_at,
      status
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
    RETURNING *
    `,
    [
      externalId,
      requestId,
      userId,
      companyId,
      correlationId,
      serviceName,
      useCaseId,
      optIn,
      action,
      dataPointGroupIds,
      lookupData,
      metadata,
      new Date(),
      'pending',
    ],
  );
  return pendingRequest(result.rows[0]);
}

export async function fulfill({externalId, status}) {
  await query(
    `UPDATE ${postgresSchema}pending_requests
    SET updated_at = $1, status = $2
    WHERE external_id = $3`,
    [new Date(), status, externalId],
  );
}

export async function updateMetadata(externalId, partialUpdate) {
  await query(
    `UPDATE ${postgresSchema}pending_requests
    SET metadata = metadata || $2
    WHERE external_id = $1`,
    [externalId, partialUpdate],
  );
}
