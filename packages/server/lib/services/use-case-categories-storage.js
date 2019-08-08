import storageImplementation from './redis';

const CATEGORIES_HASH_NAME = 'categories';

export async function getCategories() {
  const categories = await storageImplementation.hgetall(CATEGORIES_HASH_NAME);
  if (categories == null) {
    return [];
  }
  return Object.keys(categories).map(id => {
    return {id, ...JSON.parse(categories[id])};
  });
}

export function getCategory(id) {
  return storageImplementation.hget(CATEGORIES_HASH_NAME, id);
}

export function setCategory(id, value) {
  return storageImplementation.hset(CATEGORIES_HASH_NAME, id, value);
}

export function deleteCategory(id) {
  return storageImplementation.hdel(CATEGORIES_HASH_NAME, id);
}
