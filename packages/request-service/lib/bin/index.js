import debugConfig from 'debug';

import app from '../app';
import {port} from '../config';

const debug = debugConfig('identity-service:bin');
(async function main() {
  app.listen(port, () => debug(`identity-service listening on port ${port}`));
})();
