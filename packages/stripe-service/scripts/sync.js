import {sync} from '../lib/routes/sync';

(async () => {
  await sync();
  process.exit(0);
})();
