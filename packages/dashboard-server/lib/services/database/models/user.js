import {getClient} from '../../../bin/bootstrap/index';
import {postgres} from '../../../config';

export const getAll = async () => {
  const client = await getClient();
  const {results} = await client.query(
    'SELECT id, email, companyId, role FROM users',
  );
  return results;
};

export const getOne = async id => {
  // TODO: Return a user
  const client = await getClient(postgres);
  const {result} = await client.query(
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
