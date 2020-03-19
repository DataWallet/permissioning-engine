import bcrypt from 'bcrypt';
import omit from 'lodash/omit';
import {
  getRoleName,
  ROLE_PERMISSIONS,
} from '@datawallet/common/utils/admin-dashboard-roles';
import {query, withTransaction} from '@datawallet/common/node/postgres/query';
import {saveCredentials} from './third-party-credentials';
import {postgresSchema} from '../config';
import {setRole, setPermissions} from './permissions';
import {createActivationToken} from './activation-token';

/**
 * @typedef {import('@datawallet/common/utils/admin-dashboard-roles').Role} Role
 * @typedef {import('./permissions').Permission} Permission
 * @typedef {import('./activation-token').ActivationToken} ActivationToken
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
 * @typedef {SafeUser & {password: string} & Permission & ActivationToken} User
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
    registrationInitialIntent: row.registration_initial_intent,
    registrationInitialTier: row.registration_initial_tier,
    activatedAt: row.activated_at ? new Date(row.activated_at) : null,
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
    SELECT
      u.*,
      up.permissions,
      t.registration_initial_tier,
      t.registration_initial_intent,
      t.activated_at
    FROM ${postgresSchema}users u
    LEFT JOIN ${postgresSchema}user_permissions up
      ON up.user_id = u.id
    LEFT JOIN ${postgresSchema}activation_tokens t
      ON t.id = u.confirm_token
    WHERE u.id = $1
    LIMIT 1
    `,
    [id],
  );
  return user(result.rows[0]);
};

export async function getAllByCompanyId(companyId) {
  const result = await query(
    `
    SELECT
      u.*,
      up.permissions,
      t.registration_initial_tier,
      t.registration_initial_intent,
      t.activated_at
    FROM ${postgresSchema}users u
    LEFT JOIN ${postgresSchema}user_permissions up
      ON up.user_id = u.id
    LEFT JOIN ${postgresSchema}activation_tokens t
      ON t.id = u.confirm_token
    WHERE u.company_id = $1
    `,
    [companyId],
  );

  return result.rows.map(row =>
    omit(user(row), ['password', 'resetPwdToken', 'resetPwdExp']),
  );
}

/**
 *
 * @param {{id: string}|{email: string}|{resetPwdToken: string}|{confirmToken: string}} selector
 */
export async function findUser(selector) {
  if ('id' in selector) {
    return getOne(selector.id);
  }

  let where;
  if ('resetPwdToken' in selector) {
    where = ['reset_pwd_token', selector.resetPwdToken];
  } else if ('confirmToken' in selector) {
    where = ['confirm_token', selector.confirmToken];
  } else if ('email' in selector) {
    where = ['email', selector.email];
  } else {
    throw new Error(`Invalid selector ${JSON.stringify(selector)}`);
  }

  const result = await query(
    `
    SELECT
      u.*,
      up.permissions,
      t.registration_initial_tier,
      t.registration_initial_intent,
      t.activated_at
    FROM ${postgresSchema}users u
    LEFT JOIN ${postgresSchema}user_permissions up
      ON up.user_id = u.id
    LEFT JOIN ${postgresSchema}activation_tokens t
      ON t.id = u.confirm_token
    WHERE ${where[0]} = $1
    `,
    [where[1]],
  );
  return user(result.rows[0]);
}

export async function findCompanyOwner(companyId) {
  const result = await query(
    `
    SELECT
      u.*,
      up.permissions,
      t.registration_initial_tier,
      t.registration_initial_intent,
      t.activated_at
    FROM ${postgresSchema}users u
    LEFT JOIN ${postgresSchema}user_permissions up
      ON up.user_id = u.id
    LEFT JOIN ${postgresSchema}activation_tokens t
      ON t.id = u.confirm_token
    WHERE company_id = $1
      AND up.permissions = $2
    LIMIT 1
    `,
    [companyId, ROLE_PERMISSIONS.owner],
  );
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
 * companyId: string
 * role: Role
 * }} param0
 */
export async function createUser({name, email, password, companyId, role}) {
  if (!email) {
    throw new Error('`email` is mandatory');
  }
  if (!name) {
    throw new Error('`name` is mandatory');
  }
  if (!password) {
    throw new Error('`password` is mandatory');
  }
  if (!companyId) {
    throw new Error('`companyId` is mandatory');
  }
  if (await findUser({email})) {
    throw new Error(`User with email \`${email}\` already exists`);
  }

  return withTransaction(async transactionQuery => {
    const newActivationToken = await createActivationToken(
      null,
      null,
      transactionQuery,
    );

    const newUser = await transactionQuery(
      `
      INSERT INTO ${postgresSchema}users
      (name, email, password, company_id, confirm_token)
      VALUES (
        $1,
        $2,
        $3,
        (SELECT id from ${postgresSchema}companies WHERE companies.id = $4),
        $5
      )
      RETURNING *
      `,
      [
        name,
        email,
        await saltPassword(password),
        companyId,
        newActivationToken.id,
      ],
    ).then(result => user(result.rows[0]));

    await setRole(newUser.id, role, transactionQuery);

    return newUser;
  });
}

/**
 *
 * @typedef {import('./permissions').PermissionItem} PermissionItem
 * @param {{
 * email: string
 * companyId: string,
 * permissions: PermissionItem[]
 * name?: string
 * tier?: string
 * intent?: string
 * }} param0
 */
export async function createUnverifiedUser(
  {email, companyId, permissions, name, tier, intent},
  sql,
) {
  if (!sql) {
    throw new Error('Must be wrapped in a withTransaction block.');
  }
  const params = [email, companyId];

  const newActivationToken = await createActivationToken(tier, intent, sql);
  params.push(newActivationToken.id);

  if (name) {
    params.push(name);
  }

  const newUser = await sql(
    `
      INSERT INTO ${postgresSchema}users (
        email,
        company_id,
        confirm_token
        ${name ? ', name' : ''}
      )
      VALUES (
        $1,
        $2,
        $3
        ${name ? `, $4` : ''}
      )
      RETURNING *
      `,
    params,
  ).then(result => user(result.rows[0]));
  await setPermissions(newUser.id, permissions, sql);
  return newUser;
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
 * name?: string
 * resetPwdToken?: string
 * resetPwdExp?: Date
 * }} changes
 * @param {typeof query} sql
 */
export async function updateUser(
  userId,
  {email, password, name, resetPwdToken, resetPwdExp},
  sql = query,
) {
  const updates = [];
  const args = [userId];
  if (email) {
    updates.push(`email = $${args.length + 1}`);
    args.push(email);
  }
  if (name !== undefined) {
    updates.push(`name = $${args.length + 1}`);
    args.push(name);
  }
  if (password !== undefined) {
    updates.push(`password = $${args.length + 1}`);
    args.push(await saltPassword(password));
  }
  if (resetPwdToken !== undefined) {
    updates.push(`reset_pwd_token = $${args.length + 1}`);
    args.push(resetPwdToken);
  }
  if (resetPwdExp !== undefined) {
    updates.push(`reset_pwd_exp = $${args.length + 1}`);
    args.push(resetPwdExp);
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
