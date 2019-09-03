import {getClient} from '../../../bin/bootstrap/index';
import {postgres} from '../../../config';

export const getAll = async () => {
  const client = await getClient();
  const {results} = await client.query('SELECT * FROM connections');
  return results;
};

export const getOne = async id => {
  // TODO: Return a connection
  const client = await getClient(postgres);
  const {result} = await client.query(
    `SELECT * FROM connections WHERE id = $1`,
    [id],
  );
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
