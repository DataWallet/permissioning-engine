import {createHash} from 'crypto';

import {query, insert} from '@datawallet/common/node/postgres/query';

import {postgresSchema} from '../config';
import generateCode from '../helpers/code';

export const PENDING = 'pending';
export const CONFIRMED = 'confirmed';

function generateId(email) {
  const id = createHash('sha512')
    .update(email)
    .digest('hex');

  return id;
}

/**
 * @typedef {{
 *  id: string
 *  code: string
 *  status: string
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
 *  status: string
 *  date: number
 *  emails: [Identity]
 *  phones: [Identity]
 *  addresses: string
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
    status: row.status,
    date: row.date,
    emails: row.emails,
    phones: row.phones,
    addresses: row.addresses,
  };
};

export const getAll = async () => {
  const result = await query(`SELECT * FROM ${postgresSchema}users`);
  return result.rows.map(userDto);
};

export const getOne = async userId => {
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
export const getByEmail = async email => {
  const result = await query(
    `SELECT * FROM ${postgresSchema}users WHERE id = $1`,
    [generateId(email)],
  );
  return userDto(result.rows[0]);
};

/**
 * @returns {Promise<User>}
 */
export async function createUser({emails, phones, addresses}) {
  const id = generateId(emails[0]);

  const user = {
    id,
    status: PENDING,
    date: Date.now(),
    emails: emails.map(createIdentity),
    phones: phones.map(createIdentity),
    addresses,
  };

  // @TODO EXPIRE this key in 24h ?
  await insert({
    schema: postgresSchema,
    table: 'users',
    data: user,
  });

  return userDto(user);
}

export async function updateUser(id, user) {
  const escapedStrings = [];
  const values = [];
  Object.entries(user).forEach(([key, value]) => {
    escapedStrings.push(`$${values.length + 1} = $${values.length + 2}`);
    values.push(key, value);
  });

  return query(
    `UPDATE ${postgresSchema}users
      SET (${escapedStrings.join(', ')})
      WHERE id = ${id}`,
    values,
  );
}
