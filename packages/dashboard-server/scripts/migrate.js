import migrate from '../lib/services/database/index';
import {forceClose} from '../lib/services/database/query';

migrate().then(forceClose);
