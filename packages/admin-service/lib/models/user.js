import bcrypt from 'bcrypt';
import omit from 'lodash/omit';
import {getRoleName} from '@datawallet/common/utils/admin-dashboard-roles';
import {query, withTransaction} from '@datawallet/common/node/postgres/query';
import {saveCredentials} from './third-party-credentials';
import {postgresSchema} from '../config';
import {setRole, setPermissions} from './permissions';

/**
 * @typedef {import('@datawallet/common/utils/admin-dashboard-roles').Role} Role
 * @typedef {import('./permissions').Permission} Permission
 * @typedef {{
 * id: string
 * name: string
 * email: string
 * companyId: string
 * resetPwdToken?: string
 * resetPwdExp?: Date
 * confirmToken?: string
 * pending: boolean
 * }} SafeUser
 * @typedef {SafeUser & {password: string} & Permission} User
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
    resetPwdToken: row.reset_pwd_token,
    resetPwdExp: row.reset_pwd_exp ? new Date(row.reset_pwd_exp) : null,
    pending: Boolean(row.confirm_token),
    role: getRoleName(row.permissions || []),
    permissions: row.permissions || [],
    confirmToken: row.confirm_token,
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

export const getOne = async id => {
  const result = await query(
    `
    SELECT * FROM ${postgresSchema}users
    LEFT JOIN ${postgresSchema}user_permissions
    ON user_permissions.user_id = users.id
    WHERE id = $1
    `,
    [id],
  );
  return user(result.rows[0]);
};

export async function getAllByCompanyId(companyId) {
  const result = await query(
    `
    SELECT * FROM ${postgresSchema}users
    LEFT JOIN ${postgresSchema}user_permissions
    ON user_permissions.user_id = users.id
    WHERE users.company_id = $1
    `,
    [companyId],
  );

  return result.rows.map(row =>
    omit(user(row), ['password', 'resetPwdToken', 'resetPwdExp']),
  );
}

/**
 *
 * @param {{id: string}|{email: string}|{resetPwdToken: string}} selector
 */
export async function findUser(selector) {
  if ('id' in selector) {
    return getOne(selector.id);
  }
  let result;
  if ('resetPwdToken' in selector) {
    result = await query(
      `
      SELECT * FROM ${postgresSchema}users
      LEFT JOIN ${postgresSchema}user_permissions
      ON user_permissions.user_id = users.id
      WHERE reset_pwd_token = $1
      `,
      [selector.resetPwdToken],
    );
  } else if ('email' in selector) {
    result = await query(
      `
      SELECT * FROM ${postgresSchema}users
      LEFT JOIN ${postgresSchema}user_permissions
      ON user_permissions.user_id = users.id
      WHERE email = $1
      `,
      [selector.email],
    );
  } else {
    throw new Error(`Invalid selector ${JSON.stringify(selector)}`);
  }
  return user(result.rows[0]);
}

const UNSAFE_VALUES = Object.freeze(['password']);
/**
 *
 * @param {{id: string}|{email: string}} selector
 * @returns {Promise<SafeUser>}
 */
export async function findSafeUser(selector) {
  const rawUser = await findUser(selector);
  const safe = omit(rawUser, UNSAFE_VALUES);
  return safe;
}

/**
 *
 * @deprecated Only used by CLI to generate dev user
 * @param {{
 * name: string
 * email: string
 * password: string
 * companyName: string
 * role: Role
 * }} param0
 */
export async function createUser({name, email, password, companyName, role}) {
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

  return withTransaction(async transactionQuery => {
    const {id} = await transactionQuery(
      `
      INSERT INTO ${postgresSchema}users
      (name, email, password, company_id)
      VALUES (
        $1,
        $2,
        $3,
        (SELECT id from ${postgresSchema}companies WHERE name = $4)
      )
      RETURNING *
      `,
      [name, email, await saltPassword(password), companyName],
    ).then(result => user(result.rows[0]));

    await setRole(id, role, transactionQuery);
  });
}

/**
 *
 * @typedef {import('./permissions').PermissionItem} PermissionItem
 * @param {{
 * email: string
 * companyId: string,
 * permissions: PermissionItem[]
 * }} param0
 */
export async function createUnverifiedUser({email, companyId, permissions}) {
  return withTransaction(async transactionQuery => {
    const newUser = await transactionQuery(
      `
      INSERT INTO ${postgresSchema}users
      (email, company_id)
      VALUES (
        $1,
        $2
      )
      RETURNING *
      `,
      [email, companyId],
    ).then(result => user(result.rows[0]));
    await setPermissions(newUser.id, permissions, transactionQuery);
    return newUser;
  });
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

/**
 *
 * @param {string} userId
 * @param {typeof query} sql
 */
export async function deleteUser(userId, sql = query) {
  await sql(
    `
    DELETE FROM ${postgresSchema}users
    WHERE id = $1
    `,
    [userId],
  );
}

/**
 *
 * @param {string} userId
 * @param {{
 * email?: string
 * password?: string
 * name? :string
 * }} changes
 * @param {typeof query} sql
 */
export async function updateUser(userId, {email, password, name}, sql = query) {
  const updates = [];
  const args = [userId];
  if (email) {
    updates.push(`email = $${args.length + 1}`);
    args.push(email);
  }
  if (name) {
    updates.push(`name = $${args.length + 1}`);
    args.push(name);
  }
  if (password) {
    updates.push(`password = $${args.length + 1}`);
    args.push(await saltPassword(password));
  }

  await sql(
    `
      UPDATE ${postgresSchema}users
      SET ${updates.join(', ')}
      WHERE id = $1
    `,
    args,
  );
}

/**
 *
 * @param {string} userId
 * @param {typeof query} sql
 */
export async function requestPasswordResetToken(userId, sql = query) {
  const result = await sql(
    `
      UPDATE ${postgresSchema}users
      SET
        reset_pwd_token = gen_random_uuid(),
        reset_pwd_exp = now() + '24 hours'
      WHERE id = $1
      RETURNING *
      `,
    [userId],
  );

  return user(result.rows[0]);
}

/**
 *
 * @param {string} userId
 * @param {string} password
 * @param {typeof query} sql
 */
export async function resetPassword(userId, password, sql = query) {
  const result = await sql(
    `
      UPDATE ${postgresSchema}users
      SET
        reset_pwd_token = NULL,
        reset_pwd_exp = NULL,
        password = $2
      WHERE id = $1
      `,
    [userId, await saltPassword(password)],
  );

  return user(result.rows[0]);
}
