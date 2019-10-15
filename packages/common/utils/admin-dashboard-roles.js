import isEqual from 'lodash/isEqual';
import uniq from 'lodash/uniq';

export const ROLES = Object.freeze({
  owner: 'owner',
  admin: 'admin',
  content_master: 'content_master',
  brander: 'brander',
  translater: 'translater',
  analyst: 'analyst',
  integrator: 'integrator',
  custom: 'custom',
});

export const ROLE_NAMES = Object.freeze({
  owner: 'Owner',
  admin: 'Admin',
  content_master: 'Content Master',
  brander: 'Brander',
  translater: 'Translater',
  analyst: 'Analyst',
  integrator: 'Integrator',
  custom: 'Custom',
});

export const ROLES_ORDER = {
  owner: 0,
  admin: 1,
  content_master: 2,
  brander: 3,
  translater: 4,
  analyst: 5,
  integrator: 6,
  custom: 7,
};

export const PERMISSIONS = Object.freeze({
  'admin:create': 'Can create a new admin user',
  'admin:delete': 'Can delete an admin user',
  'draft:deploy': 'Can deploy a draft and rollback to a past version',
  'user:create': 'Can create a new user',
  'user:delete': 'Can delete a non-admin user',
  'categories:edit': 'Can edit categories',
  'use-cases:edit': 'Can edit use cases',
  'data-sources:edit': 'Can edit data sources',
  'data-point-groups:edit': 'Can edit data objects',
  'branding:edit': 'Can edit branding',
  'translations:edit': 'Can edit translations',
  'analytics:read': 'Can view analytics',
  'analytics:edit': 'Can edit tracked analytics',
  'user-preferences:edit':
    'Can edit the integration details of the user preferences propagation',
  'data-requests:edit':
    'Can edit the integration details of the data-requests tickets',
  'emails:edit': 'Can edit the integration details of emails and templates',
});

/**
 *
 * @typedef {keyof ROLES} Role
 * @typedef {keyof PERMISSIONS} Permission
 * @typedef {{[key in Role]: Permission[]}} RolePermissions
 * @type {RolePermissions}
 */
export const ROLE_PERMISSIONS = Object.freeze({
  owner: Object.keys(PERMISSIONS).sort(),
  admin: [
    'draft:deploy',
    'user:create',
    'user:delete',
    'categories:edit',
    'use-cases:edit',
    'data-sources:edit',
    'data-point-groups:edit',
    'branding:edit',
    'translations:edit',
    'analytics:read',
    'analytics:edit',
    'user-preferences:edit',
    'data-requests:edit',
    'emails:edit',
  ].sort(),
  content_master: [
    'categories:edit',
    'use-cases:edit',
    'data-sources:edit',
    'data-point-groups:edit',
  ].sort(),
  brander: ['branding:edit'].sort(),
  translater: ['translations:edit'].sort(),
  analyst: ['analytics:read', 'analytics:edit'].sort(),
  integrator: [
    'user-preferences:edit',
    'data-requests:edit',
    'emails:edit',
  ].sort(),
});

/**
 *
 * @param {Permission[]} permissions
 * @returns {Role} role
 */
export function getRoleName(permissions) {
  const roleName = Object.keys(ROLE_PERMISSIONS).find(key =>
    isEqual(ROLE_PERMISSIONS[key], uniq(permissions).sort()),
  );

  return roleName || 'custom';
}
