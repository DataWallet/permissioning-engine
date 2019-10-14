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
 *  useCase: string?
 *  useCaseId: string?
 *  txHash: string
 *  status: string
 *  sender: string
 *  date: number
 * }}
 */
const activity = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    date: row.date,
    userId: row.user_id,
    payload: row.payload,
    txDetails: row.tx_details,
  };
};

export async function createActivityRow({userId, payload, txDetails}) {
  const result = await query(
    `INSERT INTO ${postgresSchema}activity
      (
        user_id,
        date,
        payload,
        tx_details
      ) VALUES (
        $1,
        $2,
        $3,
        $4
      )`,
    [userId, new Date(), payload, txDetails],
  );

  return activity(result.rows[0]);
}

export async function getActivity(userId) {
  const result = await query(
    `SELECT * FROM ${postgresSchema}activity WHERE user_id = $1`,
    [userId],
  );
  return result.rows.map(activity);
}
