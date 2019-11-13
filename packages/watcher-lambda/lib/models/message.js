import {query} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * id: string
 * correlationId: string
 * body: any[]
 * }} InternalError
 *
 * @returns {InternalError}
 */
const message = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    body: row.body,
    correlationId: row.correlation_id,
  };
};

export const getOne = async id => {
  const result = await query(
    `SELECT * FROM ${postgresSchema}messages WHERE id = $1`,
    [id],
  );
  return message(result.rows[0]);
};

export async function saveMessage({correlationId, body}) {
  await query(
    `INSERT INTO ${postgresSchema}messages
      (correlation_id, body)
      VALUES (
        $1,
        $2
      )`,
    [correlationId, body],
  );
}
