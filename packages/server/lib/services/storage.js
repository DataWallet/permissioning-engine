import {promisify} from 'util';
import redis from 'redis';
import * as config from '../config';

const client = redis.createClient(config.redis);
const hgetAsync = promisify(client.hget).bind(client);
const hsetAsync = promisify(client.hset).bind(client);
const hgetallAsync = promisify(client.hgetall).bind(client);
const hdel = promisify(client.hdel).bind(client);

const storageImplementation = {
  hget: async (key, field) => {
        const value = await hgetAsync(key, field);
        try {
          return JSON.parse(value);
        } catch {
          return value;
        }
      },
  hgetall: async (key) => {
      const value = await hgetallAsync(key);
      return value;
  },
  hset: (key, field, value) =>
    hsetAsync(key, field, typeof value === 'string' ? value : JSON.stringify(value)),
  del: (key, field) =>
    hdel(key, field),
};

export async function getCategories() {
  const categories = await storageImplementation.hgetall('categories');
  if (categories == null) {
    return [];
  }
  return Object.keys(categories).map(id => { return { id: id, ...JSON.parse(categories[id]) }})
}

export async function getCategory(id) {
  return await storageImplementation.hget('categories', id);
}

export async function setCategory(id, value) {
  return await storageImplementation.hset('categories', id, value);
}

export async function deleteCategory(id) {
  return await storageImplementation.hdel('categories', id);
}