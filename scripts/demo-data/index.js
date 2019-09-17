import {promises} from 'fs';
import {join} from 'path';

import isomorphicFetch from 'isomorphic-fetch';

async function fetch(...args) {
  const response = await isomorphicFetch(...args);
  const text = await response.text();
  try {
    let json;
    if ([201, 204].includes(response.status)) {
      json = null;
    } else {
      try {
        json = JSON.parse(text);
      } catch (_) {
        throw new Error('Couldnt parse JSON response: ' + text);
      }
    }

    if (!response.ok) {
      const {error, status} = json;
      throw new Error(
        `Error while fetching: status=${status}, message=${error}`,
      );
    }
    return json;
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
}

const {readFile} = promises;

const files = [
  'roles.json',
  './use_case.json',
  'category.json',
  'data_point.json',
];
const SERVER_URL = process.env.SERVER_URL || 'http://localhost:5000';

const post = (url, body) =>
  fetch(SERVER_URL + url, {
    method: 'post',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify(body),
  });

const get = url => fetch(SERVER_URL + url).then(x => x.json());

/**
 * 1. add roles
 * 2. add users to roles
 * 3. set user identity
 * 4. add use cases
 * 5. add data point groups
 * 6. assign data point groups to use cases
 * 7. add categories
 */
(async function main() {
  const [roles, useCases, categories, dataPointGroups] = await Promise.all(
    files.map(file =>
      readFile(join(__dirname, file))
        .then(b => b.toString())
        .then(s => JSON.parse(s)),
    ),
  );

  for (const role of roles) {
    const rLog = `adding ${role.name} role`;
    console.time(rLog);
    await post('/rbac/roles', {name: role.name, description: role.description});
    console.timeEnd(rLog);

    for (const account of role.accounts) {
      const uLog = `adding ${account.address} to ${role.name}`;
      console.time(uLog);
      await post(`/rbac/roles/${role.name}/accounts/${account.address}`);
      console.timeEnd(uLog);

      const iLog = `setting identity for ${account.address}`;
      console.time(iLog);
      await post('/identity', {
        user: account.username,
        address: account.address,
        disabled: false,
      });
      console.timeEnd(iLog);
    }
  }

  const ucLog = `adding ${useCases.length} usecases`;
  console.time(ucLog);
  await post('/permissions/use-cases', useCases.map(uc => ({...uc, icon: ''})));
  console.timeEnd(ucLog);

  const dpgLog = `adding ${dataPointGroups.length} data point groups`;
  console.time(dpgLog);
  await post('/permissions/data-point-groups', dataPointGroups);
  console.timeEnd(dpgLog);

  console.time('adding data point groups to use cases');

  const {useCases: loadedUseCases} = await get('/permissions/use-cases');
  const loadedDataPoints = await get('/permissions/data-point-groups');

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
  await post('/permissions/use-cases/add-data-point-groups-to-use-cases', msgs);
  console.timeEnd('adding data point groups to use cases');

  const cLog = `adding ${categories.length} categories`;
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

    await post('/permissions/categories', {
      id: category.name
        .toLowerCase()
        .split(' ')
        .join('_'),
      name: category.name,
      description: category.description,
      useCaseIds: loadedUseCaseIds,
    });
  }
  console.timeEnd(cLog);
})();
