import {query} from '@datawallet/common/node/postgres/query';
import {insert} from '@datawallet/common/node/postgres/insert';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 *  userId: string
 *  companyId: string
 *  action: string
 *  payload: string
 * }} WaitingAction
 *
 * @returns {WaitingAction}
 */
const waitingAction = row => {
  if (!row) {
    return null;
  }

  return {
    correlationId: row.correlation_id,
    userId: row.user_id,
    companyId: row.company_id,
    action: row.action,
    payload: row.payload,
  };
};

/**
 * @param {{
 *  userId: string,
 *  correlationId: string,
 *  companyId: string,
 *  action: string,
 *  origin: string,
 *  payload: any
 * }} options
 */
export async function createWaitingAction({
  correlationId,
  userId,
  companyId,
  action,
  origin,
  payload,
}) {
  const {queryString, values} = insert(`${postgresSchema}waiting_actions`, {
    userId,
    companyId,
    correlationId,
    action,
    payload,
    origin,
  });
  const result = await query(queryString, values);
  return waitingAction(result.rows[0]);
}

export async function getWaitingActions({companyId, action}) {
  const result = await query(
    `
    SELECT * FROM ${postgresSchema}waiting_actions
      WHERE company_id = $1
      AND action = $2
  `,
    [companyId, action],
  );
  return result.rows.map(waitingAction);
}

export async function deleteWaitingActions({correlationIds}) {
  if (correlationIds.length === 0) {
    return;
  }
  await query(
    `
    DELETE FROM ${postgresSchema}waiting_actions
      WHERE (correlation_id) IN (${correlationIds
        .map((_, i) => `$${i + 1}`)
        .join(',')})
  `,
    correlationIds,
  );
}
