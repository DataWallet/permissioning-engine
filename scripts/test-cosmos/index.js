import chalk from 'chalk';

import cosmosFetchFactory from '../../packages/signing-service/lib/services/cosmos/cosmos-fetch';

const assert = require('assert');

const companyId = '00000000-0000-0000-0000-000000000000';
const cosmosRestUrl = 'http://localhost:1317';
const cosmosFetch = cosmosFetchFactory({cosmosRestUrl, companyId});

async function main() {
  console.log(`\n${chalk.whiteBright('Running tests...')}\n`);

  const useCases = await cosmosFetch('permissions/use-cases');
  assert.equal(11, useCases.length);
  console.log(`There should be 11 usecases ${chalk.green('OK')}`);

  const dataPointGroups = await cosmosFetch('permissions/data-point-groups');
  assert.equal(5, dataPointGroups.length);
  console.log(`There should be 5 data point groups ${chalk.green('OK')}`);

  const dataSources = await cosmosFetch('permissions/data-sources');
  assert.equal(2, dataSources.length);
  console.log(`There should be 2 data sources ${chalk.green('OK')}`);

  console.log(`\n${chalk.whiteBright('Tests finished.')}\n`);
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
