/* eslint-disable no-console */
import fs from 'fs';
import {join} from 'path';
import chalk from 'chalk';
import {query} from './query';

const updateLastMigrationAndClose = async (
  migrationId,
  nextMigrationToRun,
  appliedMigrations,
  schema,
) => {
  if (migrationId !== nextMigrationToRun) {
    console.log(
      `${chalk.whiteBright('Storing last migrated file in database...')}\n`,
    );
    await query(
      `UPDATE ${schema}migrations SET last_completed_migration = $1`,
      [migrationId],
    );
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
};

const migrate = async (schema, migrationsFolder) => {
  console.log(`${chalk.cyan('Running migrations:')}\n`);

  let result = await query(
    `SELECT last_completed_migration FROM ${schema}migrations LIMIT 1;`,
  );
  if (!result.rows.length) {
    result = await query(
      `INSERT INTO ${schema}migrations (last_completed_migration) VALUES (0)
      RETURNING *`,
    );
  }
  const nextMigrationToRun = result.rows[0]
    ? result.rows[0].last_completed_migration
    : 0;
  let migrationId = nextMigrationToRun;

  console.log(
    `${chalk.whiteBright(
      `Last applied migration was: ${nextMigrationToRun}`,
    )}\n`,
  );

  let appliedMigrations = 0;

  const files = fs.readdirSync(migrationsFolder).sort();

  /* eslint-disable no-await-in-loop */
  for (let i = 0; i < files.length; i += 1) {
    const fileName = files[i];
    migrationId = parseInt(fileName.substring(0, 3), 10);
    if (migrationId > nextMigrationToRun) {
      const file = join(migrationsFolder, fileName);
      const script = fs.readFileSync(file, 'utf8');
      try {
        await query(script.replace(/\$\{schema\}/g, schema));
      } catch (error) {
        console.log(`Applying ${fileName}... ${chalk.red('ERROR')}\n`);
        console.log(`${chalk.red(error)}\n`);
        await updateLastMigrationAndClose(
          migrationId - 1,
          nextMigrationToRun,
          appliedMigrations,
          schema,
        );
        return;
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
    schema,
  );
};

export default migrate;
