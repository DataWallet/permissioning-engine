import fs from 'fs';
import {join} from 'path';
import {getClient} from '../../bin/bootstrap/index';
import {postgres} from '../../config';

const updateLastCompletedMigration = async (client, number) => {
  await client.query(`UPDATE migrations SET last_completed_migration = $1`, [
    number,
  ]);
};

const migrate = async () => {
  const client = await getClient(postgres);
  const result = await client.query(
    'SELECT last_completed_migration FROM migrations LIMIT 1;',
  );
  const nextMigrationToRun = result.rows[0].last_completed_migration;
  let migrationId = nextMigrationToRun;

  const files = fs.readdirSync(join(__dirname, './migrations'));

  /* eslint-disable no-await-in-loop */
  for (let i = 0; i < files.length; i += 1) {
    const fileName = files[i];
    migrationId = parseInt(fileName.substring(0, 3), 10);
    if (migrationId > nextMigrationToRun) {
      const file = join(__dirname, 'migrations', fileName);
      const script = fs.readFileSync(file, 'utf8');
      await client.query(script);
    }
  }

  if (migrationId !== nextMigrationToRun) {
    await updateLastCompletedMigration(client, migrationId);
  }
};

export default migrate;
