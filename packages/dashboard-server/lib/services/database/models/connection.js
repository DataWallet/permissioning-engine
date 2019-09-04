import {query} from '../query';

export const getAll = async () => {
  const {results} = await query('SELECT * FROM connections');
  return results;
};

export const getOne = async id => {
  // TODO: Return a connection
  const {result} = await query(`SELECT * FROM connections WHERE id = $1`, [id]);
  return result;
};

/**
 *
 * @typedef {{
 * id?: number
 * userId?: number
 * accessToken?: string
 * refreshToken?: string
 * companyId?: number
 * }} Connection
 */

/**
 *
 * @param {Connection} param0
 */
const connection = ({id, userId, accessToken, refreshToken, companyId}) => {
  return {
    id,
    userId,
    accessToken,
    refreshToken,
    companyId,
  };
};

export default connection;
