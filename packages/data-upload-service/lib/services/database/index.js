/* eslint-disable no-console */
import {join} from 'path';
import migrate from '@datawallet/common/node/postgres/migrations';
import {postgresSchema} from '../../config';

const migrateDatabase = async () => {
  await migrate(postgresSchema, join(__dirname, './migrations'));
};

export default migrateDatabase;
