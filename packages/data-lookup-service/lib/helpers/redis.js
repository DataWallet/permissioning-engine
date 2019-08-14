import {promisify} from 'util';
import redis from 'redis';

import * as config from '../config';

const client = redis.createClient({
  ...config.redis,
  prefix: 'request-service:',
});

client.get = promisify(client.get);
client.set = promisify(client.set);

export default client;
