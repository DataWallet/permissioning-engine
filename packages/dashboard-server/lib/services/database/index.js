import fs from 'fs';
import {join} from 'path';
import query from './query';

const updateLastCompletedMigration = async number => {
  await query(`UPDATE migrations SET last_completed_migration = $1`, [number]);
};

const migrate = async () => {
  console.log(`Starting migrations...\n`);

  const result = await query(
    'SELECT last_completed_migration FROM migrations LIMIT 1;',
  );
  const nextMigrationToRun = result.rows[0].last_completed_migration;
  let migrationId = nextMigrationToRun;

  console.log(`Last applied migration was ${nextMigrationToRun}...\n`);

  const files = fs.readdirSync(join(__dirname, './migrations'));

  /* eslint-disable no-await-in-loop */
  for (let i = 0; i < files.length; i += 1) {
    const fileName = files[i];
    migrationId = parseInt(fileName.substring(0, 3), 10);
    if (migrationId > nextMigrationToRun) {
      console.log(`Applying ${fileName}...`);
      const file = join(__dirname, 'migrations', fileName);
      const script = fs.readFileSync(file, 'utf8');
      await query(script);
      console.log(`✅ ${fileName} applied\n`);
    } else {
      console.log(`Skipping ${fileName} as it was already applied...\n`);
    }
  }

  if (migrationId !== nextMigrationToRun) {
    console.log(`Storing last migrated file...`);
    await updateLastCompletedMigration(migrationId);
  }
};

export default migrate;
