import {query} from '@datawallet/common/node/postgres/query';
import {
  getRoleName,
  ROLE_PERMISSIONS,
} from '@datawallet/common/utils/admin-dashboard-roles';
import {postgresSchema} from '../config';

/**
 * @typedef {import('@datawallet/common/utils/admin-dashboard-roles').Permission} PermissionItem
 * @typedef {import('@datawallet/common/utils/admin-dashboard-roles').Role} Role
 *
 * @typedef {{
 * permissions: PermissionItem[]
 * role: Role
 * }} Permission
 * @returns {Permission}
 * */
const permission = row => {
  if (!row) {
    return null;
  }

  return {
    permissions: row.permissions,
    role: getRoleName(row.permissions),
  };
};

export async function getAllByUserId(userId) {
  const result = await query(
    `
    SELECT * FROM ${postgresSchema}user_permissions WHERE user_id = $1
    `,
    [userId],
  );
  return result.rows.map(permission);
}

/**
 *
 * @param {string} userId
 * @param {PermissionItem[]} permissions
 * @param {typeof query} sql
 */
export async function setPermissions(userId, permissions, sql = query) {
  const result = await sql(
    `
    INSERT INTO ${postgresSchema}user_permissions (user_id, permissions)
    VALUES ($1, $2)
    ON CONFLICT DO UPDATE SET permissions = $2
    `,
    [userId, permissions],
  );
  return result.rows.map(permission);
}

/**
 *
 * @param {string} userId
 * @param {Role} role
 * @param {typeof query} sql
 */
export async function setRole(userId, role, sql = query) {
  const result = await sql(
    `
    INSERT INTO ${postgresSchema}user_permissions (user_id, permissions)
    VALUES ($1, $2)
    `,
    [userId, ROLE_PERMISSIONS[role]],
  );
  return result.rows.map(permission);
}
