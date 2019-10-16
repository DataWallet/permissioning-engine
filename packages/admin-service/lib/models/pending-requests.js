import {query} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * externalId: number
 * requestId: string
 * userId: string
 * companyId: string
 * metadata: any,
 * date: number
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
    metadata: row.metadata,
    date: row.date,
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
  requestId,
  userId,
  companyId,
  metadata = {},
}) {
  const result = await query(
    `INSERT INTO ${postgresSchema}pending_requests
    (external_id, request_id, user_id, company_id, metadata, date)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *
    `,
    [externalId, requestId, userId, companyId, metadata, new Date()],
  );
  return pendingRequest(result.rows[0]);
}

export async function fulfill(externalId) {
  await query(
    `DELETE FROM ${postgresSchema}pending_requests
    WHERE external_id = $1`,
    [externalId],
  );
  return Promise.resolve();
}
