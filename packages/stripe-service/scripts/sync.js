import {sync} from '../lib/routes/sync';

(async () => {
  try {
    await sync();
    process.exit(0);
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
})();
