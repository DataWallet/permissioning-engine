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
  billing: 'billing',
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
  billing: 'Billing manager',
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
  billing: 8,
};

export const PERMISSION_ADMIN_CREATE = 'admin:create';
export const PERMISSION_ADMIN_DELETE = 'admin:delete';
export const PERMISSION_DRAFT_DEPLOY = 'draft:deploy';
export const PERMISSION_USER_CREATE = 'user:create';
export const PERMISSION_USER_DELETE = 'user:delete';
export const PERMISSION_CATEGORIES_EDIT = 'categories:edit';
export const PERMISSION_USE_CASES_EDIT = 'use-cases:edit';
export const PERMISSION_DATA_SOURCES_EDIT = 'data-sources:edit';
export const PERMISSION_DATA_POINT_GROUPS_EDIT = 'data-point-groups:edit';
export const PERMISSION_BRANDING_EDIT = 'branding:edit';
export const PERMISSION_TRANSLATIONS_EDIT = 'translations:edit';
export const PERMISSION_ANALYTICS_READ = 'analytics:read';
export const PERMISSION_ANALYTICS_EDIT = 'analytics:edit';
export const PERMISSION_USER_PREFERENCES_EDIT = 'user-preferences:edit';
export const PERMISSION_DATA_REQUESTS_EDIT = 'data-requests:edit';
export const PERMISSION_EMAILS_EDIT = 'emails:edit';
export const PERMISSION_BILLING_READ = 'billing:read';
export const PERMISSION_BILLING_EDIT = 'billing:edit';

export const PERMISSIONS = Object.freeze({
  [PERMISSION_ADMIN_CREATE]: 'Can create a new admin user',
  [PERMISSION_ADMIN_DELETE]: 'Can delete an admin user',
  [PERMISSION_DRAFT_DEPLOY]:
    'Can deploy a draft and rollback to a past version',
  [PERMISSION_USER_CREATE]: 'Can create a new user',
  [PERMISSION_USER_DELETE]: 'Can delete a non-admin user',
  [PERMISSION_CATEGORIES_EDIT]: 'Can edit categories',
  [PERMISSION_USE_CASES_EDIT]: 'Can edit use cases',
  [PERMISSION_DATA_SOURCES_EDIT]: 'Can edit data sources',
  [PERMISSION_DATA_POINT_GROUPS_EDIT]: 'Can edit data objects',
  [PERMISSION_BRANDING_EDIT]: 'Can edit branding',
  [PERMISSION_TRANSLATIONS_EDIT]: 'Can edit translations',
  [PERMISSION_ANALYTICS_READ]: 'Can view analytics',
  [PERMISSION_ANALYTICS_EDIT]: 'Can edit tracked analytics',
  [PERMISSION_USER_PREFERENCES_EDIT]:
    'Can edit the integration details of the user preferences propagation',
  [PERMISSION_DATA_REQUESTS_EDIT]:
    'Can edit the integration details of the data-requests tickets',
  [PERMISSION_EMAILS_EDIT]:
    'Can edit the integration details of emails and templates',
  [PERMISSION_BILLING_READ]: 'Can view current plan and invoices',
  [PERMISSION_BILLING_EDIT]:
    'Can edit current plan, cancel subscription and retry unpaid invoices',
});

/**
 *
 * @typedef {keyof ROLES} Role
 * @typedef {keyof PERMISSIONS} Permission
 * @typedef {{[key in Role]: Permission[]}} RolePermissions
 * @type {RolePermissions}
 */
export const ROLE_PERMISSIONS = Object.freeze({
  [ROLES.owner]: Object.keys(PERMISSIONS).sort(),
  [ROLES.admin]: [
    PERMISSION_DRAFT_DEPLOY,
    PERMISSION_USER_CREATE,
    PERMISSION_USER_DELETE,
    PERMISSION_CATEGORIES_EDIT,
    PERMISSION_USE_CASES_EDIT,
    PERMISSION_DATA_SOURCES_EDIT,
    PERMISSION_DATA_POINT_GROUPS_EDIT,
    PERMISSION_BRANDING_EDIT,
    PERMISSION_TRANSLATIONS_EDIT,
    PERMISSION_ANALYTICS_READ,
    PERMISSION_ANALYTICS_EDIT,
    PERMISSION_USER_PREFERENCES_EDIT,
    PERMISSION_DATA_REQUESTS_EDIT,
    PERMISSION_EMAILS_EDIT,
    PERMISSION_BILLING_READ,
    PERMISSION_BILLING_EDIT,
  ].sort(),
  [ROLES.content_master]: [
    PERMISSION_CATEGORIES_EDIT,
    PERMISSION_USE_CASES_EDIT,
    PERMISSION_DATA_SOURCES_EDIT,
    PERMISSION_DATA_POINT_GROUPS_EDIT,
  ].sort(),
  [ROLES.brander]: [PERMISSION_BRANDING_EDIT].sort(),
  [ROLES.translater]: [PERMISSION_TRANSLATIONS_EDIT].sort(),
  [ROLES.analyst]: [
    PERMISSION_ANALYTICS_READ,
    PERMISSION_ANALYTICS_EDIT,
  ].sort(),
  [ROLES.integrator]: [
    PERMISSION_USER_PREFERENCES_EDIT,
    PERMISSION_DATA_REQUESTS_EDIT,
    PERMISSION_EMAILS_EDIT,
  ].sort(),
  [ROLES.billing]: [PERMISSION_BILLING_READ, PERMISSION_BILLING_EDIT].sort(),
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
