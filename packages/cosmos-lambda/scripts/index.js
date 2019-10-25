import {migrateForAllCompanies} from '../migration';

migrateForAllCompanies().then(() => process.exit(0));
