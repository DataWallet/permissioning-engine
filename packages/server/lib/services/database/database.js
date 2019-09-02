import pg from 'pg';
import fs from 'fs';
import {join} from 'path';
import {postgres} from '../../config';

export const connect = async () => {
  const client = new pg.Client(postgres);
  await client.connect();
  await client.query('Select 1 + 1');
  return client;
};

const updateLastCompletedMigration = async (client, number) => {
  await client.query(
    `Update migrations set last_completed_migration = ${number}`,
  );
};

export const migrate = async () => {
  const client = await connect();
  const result = await client.query(
    'Select last_completed_migration from migrations limit 1;',
  );
  const nextMigrationToRun = result.rows[0].last_completed_migration;
  let migrationId = nextMigrationToRun;

  await fs.readdir(join(__dirname, './migrations'), async function readDir(
    err,
    files,
  ) {
    if (err) {
      process.exit(1);
    }

    await files.forEach(async function readFile(fileName) {
      migrationId = parseInt(fileName.substring(0, 3), 10);
      if (migrationId > nextMigrationToRun) {
        const file = join(__dirname, 'migrations', fileName);
        const script = fs.readFileSync(file);
        await client.query(script);
      }
    });

    if (migrationId !== nextMigrationToRun) {
      updateLastCompletedMigration(client, migrationId);
    }
  });

  client.close();
};
