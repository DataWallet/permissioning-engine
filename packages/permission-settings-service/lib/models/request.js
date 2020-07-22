import flatten from 'lodash/flatten';
import {STATUSES} from '@datawallet/constants/cosmos';
import {query, withTransaction} from '@datawallet/common/node/postgres/query';
import {transformTuplesToParamTokens} from '@datawallet/common/node/postgres/insert';

import {postgresSchema} from '../config';
import {dataPointGroup} from './data-point-group';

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
 * link: string
 * error: string
 * txDetails: object
 * downloadUrl: string
 * data: object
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
    dataPointGroups: (row.data_point_groups || [])
      .filter(Boolean)
      .map(dataPointGroup),
    link: row.download_url,
    error: row.error,
    txDetails: row.tx_details,
    downloadUrl: row.download_url,
    data: row.data,
  };
};

export async function createRequest({
  requestId = null,
  userId,
  action,
  dataPointGroupIds,
  data,
  status = STATUSES.PENDING,
  downloadURL = null,
  error = null,
  txDetails = null,
}) {
  return withTransaction(async tx => {
    const result = await tx(
      `INSERT INTO ${postgresSchema}requests
      (
        id,
        user_id,
        action,
        status,
        requested_ts,
        download_url,
        error,
        tx_details,
        data
      ) VALUES (
        CASE WHEN $1::uuid IS NULL THEN gen_random_uuid() ELSE $1::uuid END,
        $2,
        $3,
        $4,
        $5,
        $6,
        $7,
        $8,
        $9
      ) RETURNING *`,
      [
        requestId,
        userId,
        action,
        status,
        new Date(),
        downloadURL,
        error,
        txDetails,
        data,
      ],
    );

    const requestFromDb = request(result.rows[0]);
    const joinTableTuples = dataPointGroupIds
      .filter(Boolean)
      .map(id => [id, requestFromDb.id]);

    if (joinTableTuples.length) {
      await tx(
        `INSERT INTO ${postgresSchema}data_point_groups_requests
        (
          data_point_group_id,
          request_id
        ) VALUES ${transformTuplesToParamTokens(joinTableTuples)}`,
        flatten(joinTableTuples),
      );
    }

    return requestFromDb;
  });
}

export async function getRequests({userId, limit = 100}) {
  const result = await query(
    `SELECT r.id,
            r.user_id,
            r.action,
            r.status,
            r.requested_ts,
            r.done_ts,
            r.download_url,
            r.error,
            r.tx_details,
            r.data,
            jsonb_agg(to_jsonb(dpg)) as data_point_groups
       FROM ${postgresSchema}requests r
              LEFT JOIN ${postgresSchema}data_point_groups_requests dpgr
                  ON (dpgr.request_id = r.id)
              LEFT JOIN ${postgresSchema}data_point_groups dpg
                  ON (dpgr.data_point_group_id = dpg.id)
      WHERE r.user_id = $1
      GROUP BY r.id,
               r.user_id,
               r.action,
               r.status,
               r.requested_ts,
               r.done_ts,
               r.download_url,
               r.error,
               r.tx_details,
               r.data
      ORDER BY r.requested_ts DESC
      LIMIT $2
    `,
    [userId, limit],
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
export async function updateRequest(requestId, status, downloadUrl, error) {
  return query(
    `UPDATE ${postgresSchema}requests
      SET
        done_ts = $1,
        status = $2,
        download_url = $3,
        error = $4
      WHERE id = $5`,
    [new Date(), status, downloadUrl, error, requestId],
  );
}

export async function updateTxDetails({requestId, txDetails}) {
  await query(
    `UPDATE ${postgresSchema}requests
        SET tx_details = $1
      WHERE id = $2`,
    [txDetails, requestId],
  );
}
