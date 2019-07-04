import debugConfig from 'debug';

import {bootstrap as bootstrapModels} from '@datawallet/models';
import {bootstrap as bootstrapRedis} from 'user-api/lib/helpers/redis';
import app from '../app';
import * as config from '../config';

const debug = debugConfig(`${config.serviceName}:bin`);

(async function main() {
  await bootstrapRedis(config.redis);
  debug('redis connected');
  await bootstrapModels(/* config pulled directly from environment */);
  debug('models connected');

  app.listen(config.port, () =>
    debug(`${config.serviceName} listening on port ${config.port}`),
  );
})();
