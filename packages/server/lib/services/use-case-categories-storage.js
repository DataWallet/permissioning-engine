import {promisify} from 'util';
import redis from 'redis';
import * as config from '../config';

const client = redis.createClient(config.redis);
const hgetAsync = promisify(client.hget).bind(client);
const hsetAsync = promisify(client.hset).bind(client);
const hgetallAsync = promisify(client.hgetall).bind(client);
const hdel = promisify(client.hdel).bind(client);

const CATEGORIES_HASH_NAME = 'categories';

const storageImplementation = {
  hget: async (key, field) => {
    const value = await hgetAsync(key, field);
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  },
  hgetall: async key => {
    const value = await hgetallAsync(key);
    return value;
  },
  hset: (key, field, value) =>
    hsetAsync(
      key,
      field,
      typeof value === 'string' ? value : JSON.stringify(value),
    ),
  del: (key, field) => hdel(key, field),
};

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
