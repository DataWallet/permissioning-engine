/* eslint-disable no-console */
import fs from 'fs';
import {join} from 'path';
import chalk from 'chalk';
import uniq from 'lodash/uniq';
import {withTransaction} from './query';

const updateLastMigrationAndClose = async ({
  migrationId,
  nextMigrationToRun,
  appliedMigrations,
  schema,
  logger,
  query,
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

  if (appliedMigrations === 1) {
    logger(`${chalk.whiteBright('1 migration was applied')}\n`);
  } else if (appliedMigrations > 1) {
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

  const trimmedSchema = schema.split('.')[0];

  await withTransaction(async query => {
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

    let appliedMigrations = 0;

    const files = fs.readdirSync(migrationsFolder).sort();
    const migrationIds = uniq(
      files.map(fileName => parseInt(fileName.substring(0, 3), 10)),
    );
    const latestMigrationId = Math.max(...migrationIds);

    if (migrationIds.length !== files.length) {
      logger(files);
      throw new Error(`❌ Error while migrating! (reason: duplicate-id-found)`);
    }

    if (nextMigrationToRun > latestMigrationId) {
      logger(
        `Skipping migrations (reason: saved (${nextMigrationToRun}) higher than saved files (${files.find(
          x => parseInt(x.substring(0, 3), 10) === latestMigrationId,
        )}). Did you swap branches recently?`,
      );
      return;
    }

    if (nextMigrationToRun === latestMigrationId) {
      logger(`Skipping migrations (reason: up-to-date)`);
      return;
    }

    await files.reduce(async (_, fileName) => {
      await _;
      if (!fileName.match(/^\d{3}.+\.sql$/)) {
        logger(
          `Skipping ${fileName} as it does not look like a migration file`,
        );
        return;
      }
      migrationId = parseInt(fileName.substring(0, 3), 10);
      if (migrationId > nextMigrationToRun) {
        const file = join(migrationsFolder, fileName);
        const script = fs.readFileSync(file, 'utf8');
        try {
          // eslint-disable-next-line no-await-in-loop
          await query(script.replace(/\$\{schema\}/g, schema));
        } catch (error) {
          logger(`Applying ${fileName}... ${chalk.red('ERROR')}\n`);
          logger(`${chalk.red(error)}\n`);
          // eslint-disable-next-line no-await-in-loop
          await updateLastMigrationAndClose({
            migrationId: migrationId - 1,
            nextMigrationToRun,
            appliedMigrations,
            schema,
            logger,
          });
          throw new Error(error);
        }
        logger(`Applying ${fileName}... ${chalk.green('OK')}\n`);
        appliedMigrations += 1;
      }
    }, Promise.resolve());

    await updateLastMigrationAndClose({
      migrationId,
      nextMigrationToRun,
      appliedMigrations,
      schema,
      logger,
      query,
    });
  });
};

export default migrate;
