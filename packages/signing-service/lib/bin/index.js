import debug from 'debug';

import app from '../app';
import {port} from '../config';

const log = debug('server:bin');
(async function main() {
  app.listen(port, () => log(`signing-service listening on port ${port}`));
})();
