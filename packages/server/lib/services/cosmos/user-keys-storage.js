import storageImplementation from '../redis';

const getKey = userId => `user_keys_${userId}`;

export async function addWallet(userId, value) {
  return storageImplementation.rpush(
    getKey(userId),
    JSON.stringify({
      ...value,
      date: Date.now(),
    }),
  );
}

export async function getWallet(userId) {
  const items = await storageImplementation.lrange(getKey(userId), 0, -1);
  return items.map(a => JSON.parse(a));
}
