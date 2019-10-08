import migrateDatabase from '../lib/database/index';
import {forceClose} from '@datawallet/common/node/postgres/query';

migrateDatabase().then(forceClose);
