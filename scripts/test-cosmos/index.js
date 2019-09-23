import {getUseCases} from '../../packages/server/lib/routes/use-cases';
import chalk from 'chalk';

/**
 * 1. get use cases
 */
async function main() {
  console.log(`\n${chalk.whiteBright('Running tests...')}\n`);
  const {useCases: loadedUseCases} = await getUseCases();
  console.log(`Total use cases: ${loadedUseCases.length}`);
  console.log(`\n${chalk.whiteBright('Tests finished.')}\n`);
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
