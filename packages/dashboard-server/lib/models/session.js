import {query} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * userId: string
 * tokenId: string
 * issAt: Date
 * expIn: Date
 * }} Session
 * @returns {Session}
 * */
const session = row => {
  if (!row) {
    return null;
  }

  return {
    userId: row.user_id,
    tokenId: row.token_id,
    issAt: row.iss_at,
    expIn: row.exp_in,
  };
};

export const getAll = async () => {
  const result = await query(`SELECT * FROM ${postgresSchema}sessions`);
  return result.rows.map(session);
};

export const getAllByUser = async userId => {
  const result = await query(
    `SELECT * FROM ${postgresSchema}sessions WHERE user_id = $1`,
    [userId],
  );
  return session(result.rows[0]);
};
