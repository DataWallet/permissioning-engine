import chalk from 'chalk';

import cosmosFetchFactory from '../../packages/signing-service/lib/services/cosmos/cosmos-fetch';

const assert = require('assert');

const companyId = '00000000-0000-0000-0000-000000000000';
const cosmosRestUrl = 'http://localhost:1317';
const cosmosFetch = cosmosFetchFactory({cosmosRestUrl, companyId});

async function main() {
  console.log(`\n${chalk.whiteBright('Running tests...')}\n`);

  const useCases = await cosmosFetch('permissions/use-cases');
  const EXPECTED_USE_CASES_N = 20;
  assert.equal(useCases.length, EXPECTED_USE_CASES_N);
  console.log(
    `There should be ${EXPECTED_USE_CASES_N} usecases ${chalk.green('OK')}`,
  );

  const dataPointGroups = await cosmosFetch('permissions/data-point-groups');
  const EXPECTED_DPGS_N = 8;
  assert.equal(dataPointGroups.length, EXPECTED_DPGS_N);
  console.log(
    `There should be ${EXPECTED_DPGS_N} data point groups ${chalk.green('OK')}`,
  );

  const dataSources = await cosmosFetch('permissions/data-sources');
  const EXPECTED_DS_N = 1;
  assert.equal(dataSources.length, EXPECTED_DS_N);
  console.log(
    `There should be ${EXPECTED_DS_N} data sources ${chalk.green('OK')}`,
  );

  console.log(`\n${chalk.whiteBright('Tests finished.')}\n`);
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
