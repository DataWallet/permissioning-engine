import fetch from 'isomorphic-fetch';
import {getNewWalletFromSeed} from '@lunie/cosmos-keys';

import {addUseCase, addDataPoint} from './newmsgs';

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
  await fetch('http://localhost:5000/unsafe-add-keys', {
    ...opts,
    body: JSON.stringify({
      id: 'admin',
      value: adminData,
    }),
  });

  const usecases = ['first use case', 'second use case'];
  for (const usecase of usecases) {
    console.log('adding use case', usecase);
    await fetch('http://localhost:5000', {
      ...opts,
      body: JSON.stringify(
        addUseCase({
          namePhraseId: usecase,
          shortDescPhraseId: 'Wow this is a great description',
          longDescPhraseId: 'Wow this is a great description',
          sender: adminData.cosmosAddress,
        }),
      ),
    });
    await sleep(1000);
  }

  const datapoints = ['email address', 'telephone'];
  for (const datapoint of datapoints) {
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

  const useCases = await fetch('http://localhost:5000/permissions/usecases').then(x =>
    x.json(),
  );

  console.log('usecases', useCases);

  process.exit(0);
})();
