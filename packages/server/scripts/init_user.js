import fetch from 'isomorphic-fetch';
import {getNewWalletFromSeed} from '@lunie/cosmos-keys';

import {addItem, addSet, updateItem, addItemToSet, registerToSet} from './msgs';

const userId = 'new_user_1';
const opts = {
  method: 'post',
  headers: {
    'content-type': 'application/json',
    'x-signed-user-id': userId,
  },
};

const sleep = n => new Promise(resolve => setTimeout(resolve, n));

(async function main() {
  const {cosmosAddress} = await fetch(
    `http://localhost:5000/user/${userId}`,
  ).then(x => x.json());
  console.log('created user', userId, 'with address', cosmosAddress);

  const setIds = await fetch('http://localhost:5000/permissions/sets').then(x =>
    x.json(),
  );
  for (const setId of setIds) {
    console.log('assigning user', cosmosAddress, 'to set', setId);
    await fetch('http://localhost:5000', {
      ...opts,
      body: JSON.stringify(
        registerToSet({
          set_id: setId,
          sender: cosmosAddress,
        }),
      ),
    });
    await sleep(1000);
  }

  process.exit(0);
})();
