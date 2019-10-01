/* eslint-disable no-console */
import {join} from 'path';
import {postgresSchema} from '../../config';
import migrate from '../../../../common/postgres/migrations';

const migrateDatabase = async () => {
  await migrate(postgresSchema, join(__dirname, './migrations'));
};

export default migrateDatabase;
