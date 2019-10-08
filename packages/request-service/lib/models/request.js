import {v4} from 'uuid';

import {STATUSES} from '@datawallet/constants/cosmos';
import {query} from '@datawallet/common/node/postgres/query';

import {postgresSchema} from '../config';

/**
 * @param {*} row
 * @typedef {{
 *  id: string
 *  action: string
 *  status: string
 *  requestedTs: number
 *  doneTs: number
 *  emails: [import('./user').Identity]
 *  phones: [import('./user').Identity]
 *  addresses: [string]
 * }}
 */
const request = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    action: row.action,
    status: row.status,
    requestedTs: row.requested_ts,
    doneTs: row.done_ts || null,
    emails: row.emails,
    phones: row.phones,
    addresses: row.addresses,
  };
};

export async function createRequest(userId, action, data) {
  const result = await query(
    `INSERT INTO ${postgresSchema}requests
      (
        id,
        user_id,
        action,
        requested_ts,
        status,
        emails,
        phones,
        addresses
      ) VALUES (
        $1,
        $2,
        $3,
        $4,
        $5,
        $6,
        $7,
        $8
      ) RETURNING *`,
    [
      v4(),
      userId,
      action,
      Date.now(),
      STATUSES.PENDING,
      data.emails,
      data.phones,
      data.addresses,
    ],
  );

  return request(result.rows[0]);
}

export async function getRequests(userId) {
  const result = await query(
    `SELECT * FROM ${postgresSchema}requests WHERE user_id = $1`,
    [userId],
  );
  return result.rows.map(request);
}

export async function getRequest(userId, requestId) {
  const result = await query(
    `SELECT * FROM ${postgresSchema}requests
      WHERE user_id = $1 AND id = $2`,
    [userId, requestId],
  );
  return result.rows.map(request);
}

/**
 *
 * @param {string} userId
 * @param {string} requestId
 * @param {{[x: string]: any}} updates
 */
export async function updateRequest(userId, requestId, updates) {
  return query(
    `UPDATE ${postgresSchema}requests
      SET (
        done_ts = $1,
        phones = $2,
        addresses = $3,
        emails = $4
      )
      WHERE id = $5
        AND user_id = $6`,
    [
      Date.now(),
      updates.phones,
      updates.addresses,
      updates.emails,
      requestId,
      userId,
    ],
  );
}
