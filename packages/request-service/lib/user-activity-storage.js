import storageImplementation from './helpers/redis';

const getKey = userId => `user_activity_${userId}`;

export async function addItem(userId, value) {
  return storageImplementation.rpush(
    getKey(userId),
    JSON.stringify({
      ...value,
      date: Date.now(),
    }),
  );
}

export async function getItems(userId) {
  const items = await storageImplementation.lrange(getKey(userId), 0, -1);
  return items.map(a => JSON.parse(a));
}
