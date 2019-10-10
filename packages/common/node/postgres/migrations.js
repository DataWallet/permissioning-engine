/* eslint-disable no-console */
import fs from 'fs';
import {join} from 'path';
import chalk from 'chalk';
import {query} from './query';

const updateLastMigrationAndClose = async ({
  migrationId,
  nextMigrationToRun,
  appliedMigrations,
  schema,
  logger,
}) => {
  if (migrationId !== nextMigrationToRun) {
    logger(
      `${chalk.whiteBright('Storing last migrated file in database...')}\n`,
    );
    await query(
      `UPDATE ${schema}migrations SET last_completed_migration = $1`,
      [migrationId],
    );
  }

  if (appliedMigrations === 0) {
    logger(`${chalk.whiteBright('No migrations were applied')}\n`);
  } else if (appliedMigrations === 1) {
    logger(`${chalk.whiteBright('1 migration was applied')}\n`);
  } else {
    logger(
      `${chalk.whiteBright(`${appliedMigrations} migrations were applied`)}\n`,
    );
  }
};

const migrate = async (schema, migrationsFolder, logger = console.log) => {
  if (schema.charAt(schema.length - 1) !== '.') {
    throw new Error(
      `Error before applying any migration: schema should end with a dot, received \`${schema}\``,
    );
  }

  logger(`${chalk.cyan('Running migrations:')}\n`);
  const trimmedSchema = schema.split('.')[0];

  await query('CREATE EXTENSION IF NOT EXISTS citext WITH SCHEMA public');
  await query('CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA public');
  await query(`CREATE SCHEMA IF NOT EXISTS ${trimmedSchema}`);
  await query(
    `CREATE TABLE IF NOT EXISTS ${schema}migrations(last_completed_migration SMALLINT)`,
  );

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

  logger(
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
        logger(`Applying ${fileName}... ${chalk.red('ERROR')}\n`);
        logger(`${chalk.red(error)}\n`);
        await updateLastMigrationAndClose({
          migrationId: migrationId - 1,
          nextMigrationToRun,
          appliedMigrations,
          schema,
          logger,
        });
        return;
      }
      logger(`Applying ${fileName}... ${chalk.green('OK')}\n`);
      appliedMigrations += 1;
    } else {
      logger(
        `${chalk.yellow(
          `Skipping ${fileName} as it was already applied...`,
        )}\n`,
      );
    }
  }

  await updateLastMigrationAndClose({
    migrationId,
    nextMigrationToRun,
    appliedMigrations,
    schema,
    logger,
  });
};

export default migrate;
