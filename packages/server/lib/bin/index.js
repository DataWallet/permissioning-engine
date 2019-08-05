import debugConfig from 'debug';

import app from '../app';
import {port} from '../config';

const debug = debugConfig('server:bin');
(async function main() {
  app.listen(port, () => debug(`server listening on port ${port}`));
})();
