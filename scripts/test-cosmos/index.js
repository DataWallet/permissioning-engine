import {getUseCases} from '../../packages/server/lib/routes/use-cases';
import {getDataPointGroups} from '../../packages/server/lib/routes/data-point-groups';
import {getCategories} from '../../packages/server/lib/services/use-case-categories-storage';
import chalk from 'chalk';
var assert = require('assert');

async function main() {
  console.log(`\n${chalk.whiteBright('Running tests...')}\n`);

  const {useCases: loadedUseCases} = await getUseCases();
  assert.equal(11, loadedUseCases.length);
  console.log(`There should be 11 usecases ${chalk.green('OK')}`);

  const loadedDataPoints = await getDataPointGroups();
  assert.equal(5, loadedDataPoints.length);
  console.log(`There should be 5 data point groups ${chalk.green('OK')}`);

  const categories = await getCategories();
  assert.equal(5, categories.length);
  console.log(`There should be 5 categories ${chalk.green('OK')}`);

  console.log(`\n${chalk.whiteBright('Tests finished.')}\n`);
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
