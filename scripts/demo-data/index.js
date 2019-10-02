import {promises} from 'fs';
import {join} from 'path';
import chalk from 'chalk';
import {
  createRole,
  setUserIdentity,
  addAccountToRole,
} from '../../packages/server/lib/services/rbac';
import {
  getUseCases,
  addUseCases,
  addDataPointGroupsToUseCases,
} from '../../packages/server/lib/routes/use-cases';
import {
  getDataPointGroups,
  addDataPointGroups,
} from '../../packages/server/lib/routes/data-point-groups';
import {setCategory} from '../../packages/server/lib/services/use-case-categories-storage';

const {readFile} = promises;

const files = [
  'roles.json',
  './use_case.json',
  'category.json',
  'data_point.json',
];

async function run(msg, cb) {
  process.stdout.write('\n' + msg);
  const now = Date.now();
  if (typeof cb === 'function') await cb();
  else await cb;
  process.stdout.write(`${chalk.green('OK')} ${Date.now() - now}ms`);
}

/**
 * 1. add roles
 * 2. add users to roles
 * 3. set user identity
 * 4. add use cases
 * 5. add data point groups
 * 6. assign data point groups to use cases
 * 7. add categories
 */
async function main() {
  console.log(`\n${chalk.whiteBright('Creating demo data in Cosmos...')}`);

  const [roles, useCases, categories, dataPointGroups] = await Promise.all(
    files.map(file =>
      readFile(join(__dirname, file))
        .then(b => b.toString())
        .then(s => JSON.parse(s)),
    ),
  );

  // create roles
  for (const role of roles) {
    const rLog = `adding ${role.name} role... `;
    await run(rLog, createRole(role.name, role.description));
  }

  // add users to roles
  for (const role of roles) {
    for (const account of role.accounts) {
      const uLog = `adding ${account.address} to ${role.name}...`;
      await run(uLog, addAccountToRole(role.name, account.address));

      const iLog = `setting identity for ${account.address}...`;
      await run(
        iLog,
        setUserIdentity(account.username, account.address, false),
      );
    }
  }

  const ucLog = `adding ${useCases.length} usecases...`;
  await run(ucLog, addUseCases(useCases));

  const dpgLog = `adding ${dataPointGroups.length} data point groups...`;
  await run(dpgLog, addDataPointGroups(dataPointGroups));

  const dgLog = `adding data point groups to use cases...`;

  const {useCases: loadedUseCases} = await getUseCases();
  const loadedDataPoints = await getDataPointGroups();

  const msgs = [];
  for (const useCase of useCases) {
    const {useCase: luc} = loadedUseCases.find(
      ({useCase: luc}) =>
        luc.name === useCase.name &&
        luc.shortDescription === useCase.shortDescription &&
        luc.longDescription === useCase.longDescription,
    );

    for (const dpgId of useCase.dataPointsIds) {
      const dpg = dataPointGroups.find(e => e.id === dpgId);
      const {id} = loadedDataPoints.find(
        e => e.name === dpg.name && e.description === dpg.description,
      );
      msgs.push({useCaseId: luc.id, dataPointGroupId: id});
    }
  }
  await run(dgLog, addDataPointGroupsToUseCases(msgs));

  const cLog = `adding ${categories.length} categories...`;

  await run(cLog, async () => {
    for (const category of categories) {
      const loadedUseCaseIds = category.useCaseIds.map(id => {
        const useCase = useCases.find(uc => uc.id === id);
        const loadedUseCase = loadedUseCases.find(
          ({useCase: luc}) =>
            luc.name === useCase.name &&
            luc.shortDescription === useCase.shortDescription &&
            luc.longDescription === useCase.longDescription,
        );
        return loadedUseCase.useCase.id;
      });

      const cat = {
        id: category.name
          .toLowerCase()
          .split(' ')
          .join('_'),
        name: category.name,
        description: category.description,
        useCaseIds: loadedUseCaseIds,
      };
      await setCategory(cat.id, cat);
    }
  });
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
