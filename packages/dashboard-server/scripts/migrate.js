import migrateDatabase from '../lib/services/database/index';
import {forceClose} from '@datawallet/common/node/postgres/query';

migrateDatabase().then(forceClose);
