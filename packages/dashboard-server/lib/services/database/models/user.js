import {query} from '../query';

const user = row => {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    companyId: row.company_id,
    role: row.role,
    resetPwdToken: row.reset_pwd_token,
    resetPwdExp: row.reset_pwd_exp,
  };
};

export const getAll = async () => {
  const result = await query('SELECT * FROM users');
  return result.rows.map(user);
};

export const getOne = async id => {
  const result = await query(`SELECT * FROM users WHERE id = $1`, [id]);
  return user(result.rows[0]);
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
