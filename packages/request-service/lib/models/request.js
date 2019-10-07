import {v4} from 'uuid';

import {STATUSES} from '@datawallet/constants/cosmos';
import {query, insert} from '@datawallet/common/node/postgres/query';

import {postgresSchema} from '../config';

/**
 * @typedef {{
 *
 * }}
 * @param {*} row
 */
const request = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    action: row.action,
    status: row.status,
    requestedTs: row.requestedTs,
    doneTs: row.doneTs || null,
    emails: row.emails,
    phones: row.phones,
    addresses: row.addresses,
  };
};

export async function createRequest(userId, action, data) {
  const req = {
    ...data,
    id: v4(),
    user_id: userId,
    action,
    requestedTs: Date.now(),
    status: STATUSES.PENDING,
    doneTs: null,
  };

  await insert({schema: postgresSchema, table: 'requests', data: req});
  return req;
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

export async function updateRequest(userId, requestId, updates) {
  const escapedStrings = [];
  const values = [];

  const update = {
    ...updates,
    user_id: userId,
    requested_ts: updates.requestedTs,
    done_ts: Date.now(),
  };

  Object.entries(update).forEach(([key, value]) => {
    escapedStrings.push(`$${values.length + 1} = $${values.length + 2}`);
    values.push(key, value);
  });

  return query(
    `UPDATE ${postgresSchema}users
      SET (${escapedStrings.join(', ')})
      WHERE id = ${requestId}`,
    values,
  );
}
