import chalk from 'chalk';
import fetch from 'isomorphic-fetch';

import {getAll as getCategories} from '../../packages/permission-settings-service/lib/services/use-case-categories/models/category';

var assert = require('assert');

const companyId = '00000000-0000-0000-0000-000000000000';

async function main() {
  console.log(`\n${chalk.whiteBright('Running tests...')}\n`);

  const categories = await getCategories(companyId);
  assert.equal(5, categories.length);
  console.log(`There should be 5 categories ${chalk.green('OK')}`);

  const {
    result: {useCases},
  } = await fetch('http://localhost:1317/permissions/use-cases').then(x =>
    x.json(),
  );
  assert.equal(11, useCases.length);
  console.log(`There should be 11 usecases ${chalk.green('OK')}`);

  const {result: dataPointGroups} = await fetch(
    'http://localhost:1317/permissions/data-point-groups',
  ).then(x => x.json());
  assert.equal(5, dataPointGroups.length);
  console.log(`There should be 5 data point groups ${chalk.green('OK')}`);

  console.log(`\n${chalk.whiteBright('Tests finished.')}\n`);
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
