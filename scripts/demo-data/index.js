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
  console.log(`\n${chalk.whiteBright('Creating demo data in Cosmos...')}\n`);

  const [roles, useCases, categories, dataPointGroups] = await Promise.all(
    files.map(file =>
      readFile(join(__dirname, file))
        .then(b => b.toString())
        .then(s => JSON.parse(s)),
    ),
  );

  for (const role of roles) {
    const rLog = `adding ${role.name} role... ${chalk.green('OK')}`;
    console.time(rLog);
    await createRole(role.name, role.description);
    console.timeEnd(rLog);

    for (const account of role.accounts) {
      const uLog = `adding ${account.address} to ${role.name}... ${chalk.green(
        'OK',
      )}`;
      console.time(uLog);
      await addAccountToRole(role.name, account.address);
      console.timeEnd(uLog);

      const iLog = `setting identity for ${account.address}... ${chalk.green(
        'OK',
      )}`;
      console.time(iLog);
      await setUserIdentity(account.username, account.address, false);
      console.timeEnd(iLog);
    }
  }

  const ucLog = `adding ${useCases.length} usecases... ${chalk.green('OK')}`;
  console.time(ucLog);
  await addUseCases(useCases);
  console.timeEnd(ucLog);

  const dpgLog = `adding ${
    dataPointGroups.length
  } data point groups... ${chalk.green('OK')}`;
  console.time(dpgLog);
  await addDataPointGroups(dataPointGroups);
  console.timeEnd(dpgLog);

  const dgLog = `adding data point groups to use cases... ${chalk.green('OK')}`;
  console.time(dgLog);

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
  await addDataPointGroupsToUseCases(msgs);
  console.timeEnd(dgLog);

  const cLog = `adding ${categories.length} categories... ${chalk.green('OK')}`;
  console.time(cLog);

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
  console.timeEnd(cLog);
}

main()
  .then(() => process.exit(0))
  .catch(error => {
    console.error(error);
    process.exit(1);
  });
