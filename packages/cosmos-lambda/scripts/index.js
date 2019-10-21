import {continueMigration} from '../migration';

const companyId = process.argv[2];
const cosmosUrl = process.argv[3];

continueMigration(companyId, cosmosUrl).then(() => process.exit(0));
