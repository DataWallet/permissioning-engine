import chalk from 'chalk';
import fetch from 'isomorphic-fetch';

const assert = require('assert');

async function main() {
  console.log(`\n${chalk.whiteBright('Running tests...')}\n`);

  const {
    result: {useCases},
  } = await fetch('http://localhost:1317/permissions/use-cases').then(x =>
    x.json(),
  );

  assert.equal(11, useCases.length);
  console.log(`There should be 11 usecases ${chalk.green('OK')}`);

  const {
    result: {dataPointGroups},
  } = await fetch('http://localhost:1317/permissions/data-point-groups').then(
    x => x.json(),
  );
  assert.equal(5, dataPointGroups.length);
  console.log(`There should be 5 data point groups ${chalk.green('OK')}`);

  const {result: dataSources} = await fetch(
    'http://localhost:1317/permissions/data-sources',
  ).then(x => x.json());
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
