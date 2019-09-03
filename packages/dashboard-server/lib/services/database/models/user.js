import {connect} from '../database';

export const getAll = async () => {
  const client = await connect();
  const {results} = await client.query('SELECT * FROM users');
  return results;
};

export const getOne = async id => {
  // TODO: Return a user
  const client = await connect();
  const {result} = await client.query(`SELECT * FROM users WHERE id = $1`, [
    id,
  ]);
  return result;
};

/**
 *
 * @typedef {{
 * id?: number
 * name?: string
 * }} User
 */

/**
 *
 * @param {User} param0
 */
const user = ({id, name}) => {
  return {
    id,
    name,
  };
};

export default user;
