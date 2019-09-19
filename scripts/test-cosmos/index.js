import {getUseCases} from '../../packages/server/lib/routes/use-cases';

/**
 * 1. get use cases
 */
async function main() {
  const {useCases: loadedUseCases} = await getUseCases();
  console.log(loadedUseCases.length);
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
