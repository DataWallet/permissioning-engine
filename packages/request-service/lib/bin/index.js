import debugConfig from 'debug';
import app from '../app';
import {port} from '../config';

const debug = debugConfig('request-service:bin');

(function main() {
  app.listen(port, () => debug(`request-service listening on port ${port}`));
})();
