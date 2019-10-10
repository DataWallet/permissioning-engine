import bcrypt from 'bcrypt';
import omit from 'lodash/omit';
import {query} from '@datawallet/common/node/postgres/query';
import {saveCredentials} from './third-party-credentials';
import {postgresSchema} from '../config';

export const ROLE_ENUM = ['default', 'admin'];
/**
 *
 * @typedef {{
 * id: string
 * name: string
 * email: string
 * companyId: string
 * role?: 'admin'|'default'
 * resetPwdToken?: string
 * resetPwdExp?: Date
 * }} SafeUser
 * @typedef {SafeUser & {password: string}} User
 *
 * @returns {User}
 */
const user = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    name: row.name,
    password: row.password,
    email: row.email,
    companyId: row.company_id,
    role: ROLE_ENUM[row.role] || 'default',
    resetPwdToken: row.reset_pwd_token,
    resetPwdExp: row.reset_pwd_exp,
  };
};

/**
 * @param {string} password
 * @returns {Promise<string>} derivedKey
 */
function saltPassword(password) {
  return new Promise((resolve, reject) => {
    bcrypt.hash(password, 12, (err, derivedKey) => {
      if (err) {
        reject(err);
      } else {
        resolve(derivedKey);
      }
    });
  });
}

/**
 * @param {string} derivedKey
 * @param {string} potentialPassword
 * @returns {Promise<boolean>} areIdenticalPasswords
 */
export function verifyPassword(derivedKey, potentialPassword) {
  return new Promise((resolve, reject) => {
    bcrypt.compare(
      potentialPassword,
      derivedKey,
      (err, areIdenticalPasswords) => {
        if (err) {
          reject(err);
        } else {
          resolve(areIdenticalPasswords);
        }
      },
    );
  });
}

export const getAll = async () => {
  const result = await query(`SELECT * FROM ${postgresSchema}users`);
  return result.rows.map(user);
};

export const getOne = async id => {
  const result = await query(
    `SELECT * FROM ${postgresSchema}users WHERE id = $1`,
    [id],
  );
  return user(result.rows[0]);
};

/**
 *
 * @param {{id?: string, email?: string}} selector
 */
export async function findUser(selector) {
  if (selector.id) {
    return getOne(selector.id);
  }
  if (selector.email) {
    const result = await query(
      `SELECT * FROM ${postgresSchema}users WHERE email = $1`,
      [selector.email],
    );
    return user(result.rows[0]);
  }

  throw new Error(`Invalid selector ${JSON.stringify(selector)}`);
}

const UNSAFE_VALUES = Object.freeze(['password']);
/**
 *
 * @param {{id?: string, email?: string}} selector
 * @returns {Promise<SafeUser>}
 */
export async function findSafeUser(selector) {
  const rawUser = await findUser(selector);
  const safe = omit(rawUser, UNSAFE_VALUES);
  return safe;
}

export async function createUser({name, email, password, companyName}) {
  if (!email) {
    throw new Error('`email` is mandatory');
  }
  if (!name) {
    throw new Error('`name` is mandatory');
  }
  if (!password) {
    throw new Error('`password` is mandatory');
  }
  if (!companyName) {
    throw new Error('`companyName` is mandatory');
  }
  if (await findUser({email})) {
    throw new Error(`User with email \`${email}\` already exists`);
  }

  await query(
    `INSERT INTO ${postgresSchema}users
      (name, email, password, company_id, role)
      VALUES (
        $1,
        $2,
        $3,
        (SELECT id from ${postgresSchema}companies WHERE name = $4),
        $5
      )`,
    [name, email, await saltPassword(password), companyName, 0],
  );
}

/**
 *
 * @param {{
 * id: string
 * provider: string
 * accessToken: string
 * refreshToken?: string
 * tokenSecret?: string
 * }} param0
 */
export async function addProviderInfo({
  id,
  provider,
  accessToken,
  refreshToken,
  tokenSecret,
}) {
  const u = await findUser({id});
  if (!u) {
    throw new Error(`User with id ${id} not found.`);
  }

  await saveCredentials({
    companyId: u.companyId,
    serviceName: provider,
    accessToken,
    refreshToken,
    tokenSecret,
  });
}
