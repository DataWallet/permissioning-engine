import {STATUSES} from '@datawallet/constants/cosmos';
import {query} from '@datawallet/common/node/postgres/query';

import {postgresSchema} from '../../../config';

/**
 * @typedef {import('@datawallet/constants/cosmos').Action} Action
 * @typedef {import('@datawallet/constants/cosmos').Status} Status
 *
 * @param {*} row
 * @typedef {{
 *  id: string
 *  userId: string
 *  action: Action
 *  status: Status
 *  requestedTs: number
 *  doneTs: number
 *  dataPointGroupIds: string[]
 *  link: string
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
    link: row.download_url,
  };
};

export async function createRequest({
  userId,
  action,
  dataPointGroupIds,
  status = STATUSES.PENDING,
  downloadURL = null,
}) {
  const result = await query(
    `INSERT INTO ${postgresSchema}requests
      (
        user_id,
        action,
        status,
        requested_ts,
        data_point_group_ids,
        download_url
      ) VALUES (
        $1,
        $2,
        $3,
        $4,
        $5,
        $6
      ) RETURNING *`,
    [userId, action, status, new Date(), dataPointGroupIds, downloadURL],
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
  return request(result.rows[0]);
}

/**
 * @param {string} requestId
 * @param {Status} status
 */
export async function updateRequest(requestId, status, downloadUrl) {
  return query(
    `UPDATE ${postgresSchema}requests
      SET
        done_ts = $1,
        status = $2,
        download_url = $3
      WHERE id = $4`,
    [new Date(), status, downloadUrl, requestId],
  );
}
