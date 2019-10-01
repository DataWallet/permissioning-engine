import migrateDatabase from '../lib/services/database/index';
import {forceClose} from '../../common/postgres/query';

migrateDatabase().then(forceClose);
