import {query} from '../query';

export const getAll = async () => {
  const {results} = await query('SELECT id, email, companyId, role FROM users');
  return results;
};

export const getOne = async id => {
  // TODO: Return a user
  const {result} = await query(
    `SELECT id, email, companyId, role FROM users WHERE id = $1`,
    [id],
  );
  return result;
};

/**
 *
 * @typedef {{
 * id?: number
 * email?: string
 * password?: string
 * companyId?: number
 * role?: string
 * }} User
 */

/**
 *
 * @param {User} param0
 */
const user = ({id, email, password, companyId, role}) => {
  return {
    id,
    email,
    password,
    companyId,
    role,
  };
};

export default user;
