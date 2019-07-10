import fetch from 'isomorphic-fetch';
import {getNewWalletFromSeed} from '@lunie/cosmos-keys';

import {setUserChoices} from './msgs';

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

const userId = 'new_user_1';

(async function main() {
  const {cosmosAddress} = await fetch(
    `http://localhost:5000/user/${userId}`,
  ).then(x => x.json());
  console.log('user_id:', userId);
  console.log('address', cosmosAddress);

  const sets = await fetch('http://localhost:5000/permissions/sets').then(x =>
    x.json(),
  );
  console.log(sets.length, 'available sets:', sets);
  const items = await fetch('http://localhost:5000/permissions/items').then(x =>
    x.json(),
  );
  console.log(sets.length, 'available items:', items);

  for (const set of sets) {
    const choices = await fetch(
      `http://localhost:5000/permissions/users/${cosmosAddress}/sets/${set}`,
    ).then(x => x.json());
    console.log('user choices for set', set);
    console.log(choices);
  }

  console.log('> now changing user choices for set', sets[0]);
  await fetch('http://localhost:5000', {
    method: 'post',
    headers: {
      'content-type': 'application/json',
      'x-signed-user-id': userId,
    },
    body: JSON.stringify(
      setUserChoices({
        set_id: sets[0],
        items: (await fetch(
          `http://localhost:5000/permissions/users/${cosmosAddress}/sets/${
            sets[0]
          }`,
        ).then(x => x.json())).map(i => ({...i, value: true})),
        sender: cosmosAddress,
      }),
    ),
  });

  const choices = await fetch(
    `http://localhost:5000/permissions/users/${cosmosAddress}/sets/${sets[0]}`,
  ).then(x => x.json());
  console.log('user choices for set', sets[0], 'are now');
  console.log(choices);

  process.exit(0);
})();
