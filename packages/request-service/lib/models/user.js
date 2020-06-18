import {query} from '@datawallet/common/node/postgres/query';

import {STATUSES} from '@datawallet/constants/cosmos';
import {PENDING} from '@datawallet/common/shared/request-service-statuses';
import {postgresSchema} from '../config';
import generateCode from '../helpers/code';

/**
 * @typedef {{
 *  id: string
 *  code: string
 *  status: string
 *  lastSent?: number
 * }} Identity
 *
 * @returns User
 */
function createIdentity(id) {
  return {
    id,
    code: generateCode(),
    status: PENDING,
  };
}

/**
 *
 * @typedef {{
 *  id: string
 *  companyId: string
 *  status: string
 *  createdAt: Date
 *  updatedAt: Date
 *  emails: [Identity]
 *  phones: [Identity]
 *  addresses: [string]
 *  identity: {firstName: string, lastName: string}
 *  rectify: string
 *  requestStatus: string
 *  requestType: string
 *  error: string
 * }} User
 *
 * @returns {User}
 */
const userDto = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    companyId: row.company_id,
    status: row.status,
    emails: row.emails,
    phones: row.phones,
    addresses: row.addresses,
    identity: row.identity,
    requestStatus: row.request_fulfillment_status,
    requestType: row.request_type,
    rectify: row.rectify,
    error: row.error,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
};

export const getAll = async () => {
  const result = await query(`SELECT * FROM ${postgresSchema}users`);
  return result.rows.map(userDto);
};

/**
 * @param {string} userId
 * @returns {Promise<User>}
 */
export const getUser = async userId => {
  const result = await query(
    `SELECT * FROM ${postgresSchema}users WHERE id = $1`,
    [userId],
  );
  return userDto(result.rows[0]);
};

/**
 * @param {string} email
 * @returns {Promise<User>}
 */
export const getUserByEmail = async email => {
  const result = await query(
    `SELECT *
     FROM ${postgresSchema}users
     WHERE emails[1]->>'id' = $1
     ORDER BY created_at DESC
     LIMIT 1
    `,
    [email],
  );
  return userDto(result.rows[0]);
};

/**
 * @returns {Promise<User>}
 */
export async function createUser({
  companyId,
  emails = [],
  phones = [],
  addresses,
  identity,
  rectify,
  requestType,
}) {
  const result = await query(
    `INSERT INTO ${postgresSchema}users
      (
        company_id,
        status,
        created_at,
        emails,
        phones,
        addresses,
        identity,
        rectify,
        request_fulfillment_status,
        request_type
      ) VALUES (
        $1,
        $2,
        $3,
        $4,
        $5,
        $6,
        $7,
        $8,
        $9,
        $10
      ) RETURNING *`,
    [
      companyId,
      PENDING,
      new Date(),
      emails.map(createIdentity),
      phones.map(createIdentity),
      addresses,
      identity,
      rectify,
      STATUSES.PENDING,
      requestType,
    ],
  );

  return userDto(result.rows[0]);
}

export async function updateUserColumn(id, columnName, value, sql = query) {
  const result = await sql(
    `UPDATE ${postgresSchema}users
      SET ${columnName} = $1
      WHERE id = $2
      RETURNING *`,
    [value, id],
  );
  return userDto(result.rows[0]);
}

export async function appendIdentities(id, {emails, phones, addresses}) {
  const result = await query(
    `UPDATE ${postgresSchema}users
      SET
        emails = emails || $2,
        phones = phones || $3,
        addresses = addresses || $4
      WHERE id = $1
      RETURNING *`,
    [id, emails.map(createIdentity), phones.map(createIdentity), addresses],
  );
  return userDto(result.rows[0]);
}
