import redis from './redis';

export const WAITING = 'waiting';
export const CONFIRMED = 'confirmed';

export async function getUser(id) {
  const user = await redis.get(`user:${id}`);
  return JSON.parse(user);
}

export async function createUser(id, code, data) {
  const existing = await getUser(id);

  if (existing && existing.status === CONFIRMED) {
    throw new Error('A user with this ID was already confirmed');
  }

  const user = JSON.stringify({
    code,
    data,
    status: WAITING,
    date: Date.now(),
  });

  return redis.set(`user:${id}`, user);
}

export async function updateUser(id, update) {
  const user = await getUser(id);

  const data = JSON.stringify({
    ...user,
    ...update,
  });

  return redis.set(`user:${id}`, data);
}
