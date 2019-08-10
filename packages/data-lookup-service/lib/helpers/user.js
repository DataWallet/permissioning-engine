import redis from './redis';
import generateCode from './code';

export const PENDING = 'pending';
export const CONFIRMED = 'confirmed';

function createIdentity(id) {
  return {
    id,
    code: generateCode(),
    status: PENDING,
    date: Date.now(),
  };
}

export async function getUser(id) {
  const user = await redis.get(`user:${id}`);
  return JSON.parse(user);
}

export async function createUser({emails, phones, addresses}) {
  const id = emails[0];

  const user = {
    status: PENDING,
    emails: emails.map(createIdentity),
    phones: phones.map(createIdentity),
    addresses,
  };

  await redis.set(`user:${id}`, JSON.stringify(user));
  // @TODO EXPIRE this key in 24h

  return user;
}

export async function updateUser(id, update) {
  const user = await getUser(id);

  const data = JSON.stringify({
    ...user,
    ...update,
  });

  await redis.set(`user:${id}`, data);
}
