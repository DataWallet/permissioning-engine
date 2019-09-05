import {query} from '../query';

/**
 *
 * @typedef {{
 * userId: uuid
 * tokenId: string
 * issAt: date
 * expIn: date
 * }} Session
 * @returns {Session}
 * */
const session = row => {
  return {
    userId: row.user_id,
    tokenId: row.token_id,
    issAt: row.iss_at,
    expIn: row.exp_in,
  };
};

export const getAll = async () => {
  const result = await query('SELECT * FROM sessions');
  return result.rows.map(session);
};

export const getAllByUser = async userId => {
  const result = await query(`SELECT * FROM sessions WHERE user_id = $1`, [
    userId,
  ]);
  return session(result.rows[0]);
};
