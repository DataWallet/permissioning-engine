import {createHash} from 'crypto';
import redis from '../services/redis';
import generateCode from './code';

const KEY = 'data-lookup-user:';

export const PENDING = 'pending';
export const CONFIRMED = 'confirmed';

function generateId(email) {
  const id = createHash('sha512')
    .update(email)
    .digest('hex');

  return id;
}

function createIdentity(id) {
  return {
    id,
    code: generateCode(),
    status: PENDING,
  };
}

export async function getUser(id) {
  const user = await redis.get(KEY + id);
  return JSON.parse(user);
}

export async function getUserByEmail(email) {
  return getUser(generateId(email));
}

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

  await redis.set(KEY + id, JSON.stringify(user));
  // @TODO EXPIRE this key in 24h

  return user;
}

export async function updateUser(id, user) {
  await redis.set(KEY + id, JSON.stringify(user));
}
