/* eslint-disable no-console */
import migrate from '@datawallet/common/node/postgres/migrations';
import {join} from 'path';
import {postgresSchema} from '../../config';

const migrateDatabase = async () => {
  await migrate(postgresSchema, join(__dirname, './migrations'));
};

export default migrateDatabase;
