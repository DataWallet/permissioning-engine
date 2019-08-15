import debug from 'debug';
import app from '../app';
import {port} from '../config';

const log = debug('dummy-company:bin');

(function main() {
  app.listen(port, () => log(`request-service listening on port ${port}`));
})();
