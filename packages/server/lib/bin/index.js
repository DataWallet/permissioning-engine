import debug from 'debug';
import {receiver} from '@datawallet/bus-stop';

import app from '../app';
import receiverFactory from '../receiver';
import {port} from '../config';

const log = debug('server:bin');
(async function main() {
  app.listen(port, () => log(`server listening on port ${port}`));
  receiver(receiverFactory());
})();
