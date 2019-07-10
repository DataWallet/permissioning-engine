import fetch from 'isomorphic-fetch';
import {getNewWalletFromSeed} from '@lunie/cosmos-keys';

import {addItem, addSet, updateItem, addItemToSet} from './msgs';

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

  const items = ['email', 'phone', 'engine'];
  for (const item of items) {
    console.log('adding item', item);
    await fetch('http://localhost:5000', {
      ...opts,
      body: JSON.stringify(
        addItem({
          name: item,
          description: 'Wow this is a great description',
          sender: adminData.cosmosAddress,
        }),
      ),
    });
    await sleep(1000);
  }

  const sets = ['take over the world', 'build a self driving car'];
  for (const set of sets) {
    console.log('adding set', set);
    await fetch('http://localhost:5000', {
      ...opts,
      body: JSON.stringify(
        addSet({
          name: set,
          description: 'Wow this is a great description',
          sender: adminData.cosmosAddress,
        }),
      ),
    });
    await sleep(1000);
  }

  const itemIds = await fetch('http://localhost:5000/permissions/items').then(
    x => x.json(),
  );
  const setIds = await fetch('http://localhost:5000/permissions/sets').then(x =>
    x.json(),
  );

  for (const setId of setIds) {
    for (const itemId of itemIds) {
      console.log('adding item', itemId, 'to set', setId);
      await fetch('http://localhost:5000', {
        ...opts,
        body: JSON.stringify(
          addItemToSet({
            item_id: itemId,
            set_id: setId,
            default_value: false,
            sender: adminData.cosmosAddress,
          }),
        ),
      });
      await sleep(1500);
    }
  }

  process.exit(0);
})();
