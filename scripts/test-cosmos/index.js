import {getUseCases} from '../../packages/server/lib/routes/use-cases';
import chalk from 'chalk';
var assert = require('assert');

async function main() {
  console.log(`\n${chalk.whiteBright('Running tests...')}\n`);

  const {useCases: loadedUseCases} = await getUseCases();
  assert.equal(20, loadedUseCases.length);
  console.log(`There should be 20 usecases ${chalk.green('OK')}`);

  console.log(`\n${chalk.whiteBright('Tests finished.')}\n`);
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
