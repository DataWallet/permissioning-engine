/* eslint-disable no-console */
import {join} from 'path';
import {postgresSchema} from '../../config';
import migrate from '@datawallet/common/node/postgres/migrations';

const migrateDatabase = async () => {
  await migrate(postgresSchema, join(__dirname, './migrations'));
};

export default migrateDatabase;
