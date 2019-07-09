import debugConfig from 'debug';

import app from '../app';
import {port} from '../config';

const debug = debugConfig('signing-service:bin');
(async function main() {
  app.listen(port, () => debug(`signing-service listening on port ${port}`));
})();
