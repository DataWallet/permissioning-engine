import snakeCase from 'lodash/snakecase';
import {string as escapeString} from 'pg-escape';

import {query} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * externalId: number
 * serviceName: string
 * requestId: string
 * userId: string
 * companyId: string
 * metadata: {[x: string]: string},
 * createdAt: number
 * updatedAt: number
 * status: string
 * correlationId: string,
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
    serviceName: row.service_name,
    requestId: row.request_id,
    userId: row.user_id,
    companyId: row.company_id,
    metadata: row.metadata,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    status: row.status,
    correlationId: row.correlation_id,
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
  limit = 50,
  page = 0,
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

  queryString += `
    LIMIT $${values.length + 1}`;
  values.push(limit);
  queryString += `
    OFFSET $${values.length + 1}`;
  values.push(limit * page);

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

export async function create({
  externalId,
  serviceName,
  requestId,
  userId,
  companyId,
  metadata = {},
  correlationId,
}) {
  const result = await query(
    `INSERT INTO ${postgresSchema}pending_requests
    (external_id, service_name, request_id, user_id, company_id, metadata, created_at, correlation_id)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
    RETURNING *
    `,
    [
      externalId,
      serviceName,
      requestId,
      userId,
      companyId,
      metadata,
      new Date(),
      correlationId,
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
