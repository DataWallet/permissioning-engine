/* eslint-disable no-console */
import Cosmos from '@lunie/cosmos-api/src';
import {getNewWalletFromSeed, signWithPrivateKey} from '@lunie/cosmos-keys';

const url = 'http://localhost:5000';
const chainId = 'engine';
const cosmos = new Cosmos(url, chainId);

const mnemonic =
  'weird embark dismiss detail spike fuel almost egg wedding village food degree food air ill talk elite wedding market frame family quarter expand joy';
export const {cosmosAddress, privateKey, publicKey} = getNewWalletFromSeed(
  mnemonic,
);
console.log('address:', cosmosAddress);

const signer = signMsg => {
  const signature = signWithPrivateKey(signMsg, Buffer.from(privateKey, 'hex'));
  return {
    signature,
    publicKey: Buffer.from(publicKey, 'hex'),
  };
};

const getItemIds = () => fetch(`${url}/permissions/items`).then(x => x.json());
const getItem = id =>
  fetch(`${url}/permissions/items/${id}`).then(x => x.json());
const getSetIds = () => fetch(`${url}/permissions/sets`).then(x => x.json());
export const query = {
  getItems: async (/* companyId */) => {
    const ids = await getItemIds();
    const items = await Promise.all(
      ids.map(async id => ({id, item: await getItem(id)})),
    );
    return items;
  },

  getItemsForSet: async setId => {
    const set = await fetch(`${url}/permissions/sets/${setId}`).then(x =>
      x.json(),
    );
    const items = await Promise.all(
      set.items.map(async ({item_id: itemId, default_value: defaultValue}) => {
        const item = await getItem(itemId);
        return {
          id: itemId,
          item: {
            ...item,
            defaultValue,
          },
        };
      }),
    );
    console.log(items);
    return items.reduce(
      (accum, {id, item}, index) => ({
        ...accum,
        [id]: {
          ...item,
          companyId: 'GM',
          enabled: true,
          type: 'boolean',
          icon: 'local_gas_station',
          index,
        },
      }),
      {},
    );
  },

  user: {
    getSetIds: userId =>
      fetch(`${url}/permissions/users/${userId}/sets`).then(x => x.json()),

    getItemsForSet: async (userId, setId) => {
      const items = await fetch(
        `${url}/permissions/users/${userId}/sets/${setId}`,
      ).then(x => x.json());
      console.log(`${url}/permissions/users/${userId}/sets/${setId}`, items);
      console.log(items);
      return items.reduce(
        (accum, {item_id: itemId, value}) => ({
          ...accum,
          [itemId]: value,
        }),
        {},
      );
    },
  },
  getItemIds,
  getItem,
  getSetIds,
};

async function signAndBroadcast(path, data) {
  const unsigned = await fetch(url + path, {
    method: 'post',
    headers: {
      'content-type': 'application/x-www-form-urlencoded',
    },
    body: JSON.stringify({
      ...data,
      sender: cosmosAddress,
      base_req: {
        chain_id: chainId,
        from: cosmosAddress,
      },
    }),
  }).then(x => x.json());
  console.log(unsigned);
  const msg = unsigned.value.msg[0];

  const {included} = await cosmos.send(
    cosmosAddress,
    {gas: '200000', memo: ''},
    [msg],
    signer,
  );
  return included();
}

export const tx = {
  addSet: async ({name, description}) =>
    signAndBroadcast('/permissions/sets', {name, description}),

  addItem: ({name, description}) =>
    signAndBroadcast('/permissions/items', {name, description}),

  addItemToSet: (itemId, setId, defaultValue) =>
    signAndBroadcast(`/permissions/sets/${setId}/add`, {
      item_id: itemId,
      default_value: defaultValue,
    }),

  updateItem: (itemId, {name, description}) =>
    signAndBroadcast(`/permissions/items/${itemId}`, {name, description}),

  user: {
    addToSet: (userId, setId) =>
      signAndBroadcast(`/permissions/users`, {
        user_id: userId,
        set_id: setId,
      }),

    setItemValues: (userId, setId, items) =>
      signAndBroadcast(`/permissions/users/${userId}/sets/${setId}`, {items}),
  },
};

// query.getItems().then(console.log);
