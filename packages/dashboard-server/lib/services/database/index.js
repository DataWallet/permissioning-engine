import fs from 'fs';
import {join} from 'path';
import chalk from 'chalk';
import {query, forceClose} from './query';

const updateLastMigrationAndClose = async (
  migrationId,
  nextMigrationToRun,
  appliedMigrations,
) => {
  if (migrationId !== nextMigrationToRun) {
    console.log(
      `${chalk.whiteBright('Storing last migrated file in database...')}\n`,
    );
    await query(`UPDATE migrations SET last_completed_migration = $1`, [
      migrationId,
    ]);
  }

  if (appliedMigrations === 0) {
    console.log(`${chalk.whiteBright('No migrations were applied')}\n`);
  } else if (appliedMigrations === 1) {
    console.log(`${chalk.whiteBright('1 migration was applied')}\n`);
  } else {
    console.log(
      `${chalk.whiteBright(`${appliedMigrations} migrations were applied`)}\n`,
    );
  }

  forceClose().then(() =>
    process.exit(0).catch(err => {
      console.error(err);
      process.exit(1);
    }),
  );
};

const migrate = async () => {
  console.log(`${chalk.cyan('Running migrations:')}\n`);

  const result = await query(
    'SELECT last_completed_migration FROM migrations LIMIT 1;',
  );
  const nextMigrationToRun = result.rows[0].last_completed_migration;
  let migrationId = nextMigrationToRun;

  console.log(
    `${chalk.whiteBright(
      `Last applied migration was: ${nextMigrationToRun}`,
    )}\n`,
  );

  let appliedMigrations = 0;

  const files = fs.readdirSync(join(__dirname, './migrations'));

  /* eslint-disable no-await-in-loop */
  for (let i = 0; i < files.length; i += 1) {
    const fileName = files[i];
    migrationId = parseInt(fileName.substring(0, 3), 10);
    if (migrationId > nextMigrationToRun) {
      const file = join(__dirname, 'migrations', fileName);
      const script = fs.readFileSync(file, 'utf8');
      try {
        await query(script);
      } catch (error) {
        console.log(`Applying ${fileName}... ${chalk.red('ERROR')}\n`);
        console.log(`${chalk.red(error)}\n`);
        await updateLastMigrationAndClose(
          migrationId - 1,
          nextMigrationToRun,
          appliedMigrations,
        );
      }
      console.log(`Applying ${fileName}... ${chalk.green('OK')}\n`);
      appliedMigrations += 1;
    } else {
      console.log(
        `${chalk.yellow(
          `Skipping ${fileName} as it was already applied...`,
        )}\n`,
      );
    }
  }

  await updateLastMigrationAndClose(
    migrationId,
    nextMigrationToRun,
    appliedMigrations,
  );
};

export default migrate;
