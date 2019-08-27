import {promisify} from 'util';
import redis from 'redis';
import * as config from '../config';

const client = redis.createClient(config.redis);
const hexists = promisify(client.hexists).bind(client);
const hgetAsync = promisify(client.hget).bind(client);
const hsetAsync = promisify(client.hset).bind(client);
const hgetallAsync = promisify(client.hgetall).bind(client);
const hdel = promisify(client.hdel).bind(client);
const rpush = promisify(client.rpush).bind(client);
const lpush = promisify(client.lpush).bind(client);
const lrange = promisify(client.lrange).bind(client);
const lset = promisify(client.lset).bind(client);
const get = promisify(client.get).bind(client);
const set = promisify(client.set).bind(client);
const del = promisify(client.del).bind(client);

export default {
  hexists,
  hget: async (key, field) => {
    const value = await hgetAsync(key, field);
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  },
  hgetall: hgetallAsync,
  hset: (key, field, value) =>
    hsetAsync(
      key,
      field,
      typeof value === 'string' ? value : JSON.stringify(value),
    ),
  hdel,
  rpush,
  lpush,
  lrange,
  lset,
  get,
  set,
  del,
};
