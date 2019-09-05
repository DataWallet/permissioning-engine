import {query} from '../query';

const transform = row => {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    companyId: row.company_id,
    role: row.role,
  };
};

export const getAll = async () => {
  const result = await query('SELECT * FROM users');
  return result.rows.map(transform);
};

export const getOne = async id => {
  const result = await query(`SELECT * FROM users WHERE id = $1`, [id]);
  return transform(result.rows[0]);
};

/**
 *
 * @typedef {{
 * id: uuid
 * name: string
 * email: string
 * password: string
 * companyId: uuid
 * role?: enum
 * resetPwdToken?: string
 * resetPwdExp?: date
 * }} User
 */

/**
 *
 * @param {User} param0
 */
const user = ({
  id,
  name,
  email,
  password,
  companyId,
  role,
  resetPwdToken,
  resetPwdExp,
}) => {
  return {
    id,
    name,
    email,
    password,
    companyId,
    role,
    resetPwdToken,
    resetPwdExp,
  };
};

export default user;
