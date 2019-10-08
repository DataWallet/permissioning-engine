import debug from 'debug';

import app from '../lib/app';
import {port} from '../lib/config';

const log = debug('request-service:bin');
(async function main() {
  app.listen(port, () => log(`server listening on port ${port}`));
})();
