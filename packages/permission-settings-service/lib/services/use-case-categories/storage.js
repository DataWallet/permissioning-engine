import redis from './redis';

const CATEGORIES_HASH_NAME = 'categories';

export async function getCategories() {
  const categories = await redis.hgetall(CATEGORIES_HASH_NAME);
  if (categories == null) {
    return [];
  }
  return Object.keys(categories).map(id => {
    return {id, ...JSON.parse(categories[id])};
  });
}

export function getCategory(id) {
  return redis.hget(CATEGORIES_HASH_NAME, id);
}

export function setCategory(id, value) {
  return redis.hset(CATEGORIES_HASH_NAME, id, value);
}

export function deleteCategory(id) {
  return redis.hdel(CATEGORIES_HASH_NAME, id);
}

export function deleteCategories() {
  return redis.del(CATEGORIES_HASH_NAME);
}
