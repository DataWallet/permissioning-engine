import fetch from 'isomorphic-fetch';
import {getNewWalletFromSeed} from '@lunie/cosmos-keys';

import {addUseCase, addDataPoint, addDataPointToUseCase, addOptedOutUseCaseToUser} from './newmsgs';

const adminMnemonic =
  'grid swing chef extend cup online cable discover pair arrange siren wire rotate leaf record poet nerve disagree cinnamon noble gas six replace forest';
const adminData = getNewWalletFromSeed(adminMnemonic);

const opts = {
  method: 'post',
  headers: {
    'content-type': 'application/json',
    'x-signed-user-id': 'admin',
  },
};

const sleep = n => new Promise(resolve => setTimeout(resolve, n));

(async function main() {
  const usecaseNames = ['first use case', 'second use case', 'third use case', 'forth use case'];
  for (const usecase of usecaseNames) {
    console.log('adding use case', usecase);
    await fetch('http://localhost:5000', {
      ...opts,
      body: JSON.stringify(
        addUseCase({
          name: usecase,
          shortDescription: 'Wow this is a great description',
          longDescription: 'Wow this is a great description',
          sender: adminData.cosmosAddress,
        }),
      ),
    });
    await sleep(1000);
  }

  const datapointNames = ['email address', 'telephone', 'address', 'iban'];
  for (const datapoint of datapointNames) {
    console.log('adding data point', datapoint);
    await fetch('http://localhost:5000', {
    ...opts,
      body: JSON.stringify(
        addDataPoint({
          name: datapoint,
          sender: adminData.cosmosAddress,
        }),
      ),
    });
    await sleep(1000);
  }

  const useCases = await fetch('http://localhost:5000/permissions/usecases').then(x => x.json());
  const useCaseIds = useCases.map(x => x.id);

  console.log('useCaseIds', useCaseIds);

  const dataPoints = await fetch('http://localhost:5000/permissions/datapoints').then(x => x.json());
  const dataPointIds = dataPoints.map(x => x.id);

  console.log('dataPointIds', dataPointIds);

  for (const dataPointId of dataPointIds) {
    console.log('adding data point to use case', dataPointId);
    await fetch('http://localhost:5000', {
      ...opts,
      body: JSON.stringify(
        addDataPointToUseCase({
          useCaseId: useCaseIds[0],
          dataPointId: dataPointId,
          sender: adminData.cosmosAddress,
        }),
      ),
    });
    await sleep(1000);
  }

  console.log('adding use case to user', useCaseIds[0]);
  await fetch('http://localhost:5000', {
    ...opts,
    body: JSON.stringify(
      addOptedOutUseCaseToUser({
        useCaseId: useCaseIds[0],
        user: 'testUser123',
        sender: adminData.cosmosAddress,
      }),
    ),
  });
  await sleep(1000);

  process.exit(0);
})();
