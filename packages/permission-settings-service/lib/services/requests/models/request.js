import {STATUSES} from '@datawallet/constants/cosmos';
import {query} from '@datawallet/common/node/postgres/query';

import {postgresSchema} from '../../../config';

/**
 * @param {*} row
 * @typedef {{
 *  id: string
 *  userId: string
 *  action: string
 *  status: string
 *  requestedTs: number
 *  doneTs: number
 *  dataPointGroupIds: string[]
 * }}
 */
const request = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    userId: row.user_id,
    action: row.action,
    status: row.status,
    requestedTs: row.requested_ts,
    doneTs: row.done_ts || null,
    dataPointGroupIds: row.data_point_group_ids,
  };
};

export async function createRequest({userId, action, dataPointGroupIds}) {
  const result = await query(
    `INSERT INTO ${postgresSchema}requests
      (
        user_id,
        action,
        status,
        requested_ts,
        data_point_group_ids,
      ) VALUES (
        $1,
        $2,
        $3,
        $4,
        $5,
        $6,
        $7
      ) RETURNING *`,
    [userId, action, STATUSES.PENDING, new Date(), dataPointGroupIds],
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

export async function getRequest(requestId) {
  const result = await query(
    `SELECT * FROM ${postgresSchema}requests
      WHERE id = $1`,
    [requestId],
  );
  return result.rows.map(request);
}

/**
 *
 * @param {string} requestId
 * @param {{[x: string]: any}} updates
 */
export async function updateRequest(requestId, {doneTs, status}) {
  return query(
    `UPDATE ${postgresSchema}requests
      SET (
        done_ts = $1,
        status = $2
      )
      WHERE id = $3`
    [
      new Date(),
      doneTs,
      status,
      requestId,
    ],
  );
}
