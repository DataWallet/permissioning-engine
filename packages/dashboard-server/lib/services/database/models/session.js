import {query} from '../query';

export const getAll = async () => {
  const {results} = await query('SELECT * FROM sessions');
  return results;
};

export const getOne = async id => {
  // TODO: Return a session
  const {result} = await query(`SELECT * FROM sessions WHERE id = $1`, [id]);
  return result;
};

/**
 *
 * @typedef {{
 * userId: uuid
 * tokenId: string
 * issAt: date
 * expIn: date
 * }} Session
 */

/**
 *
 * @param {Session} param0
 */
const session = ({userId, tokenId, issAt, expIn}) => {
  return {
    userId,
    tokenId,
    issAt,
    expIn,
  };
};

export default session;
