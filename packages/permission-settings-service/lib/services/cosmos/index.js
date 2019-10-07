import {signWithPrivateKey, getNewWalletFromSeed} from '@lunie/cosmos-keys';
import Cosmos from '@lunie/cosmos-api/src';

import config from './config';

const cosmos = new Cosmos(config.url, 'engine');

const adminMnemonic =
  'grid swing chef extend cup online cable discover pair arrange siren wire rotate leaf record poet nerve disagree cinnamon noble gas six replace forest';

export const adminData = getNewWalletFromSeed(adminMnemonic);

export async function sendSignedMessage(action, wallet = adminData) {
  const {cosmosAddress, publicKey, privateKey} = wallet;
  const cosmosResult = await cosmos.send(
    cosmosAddress,
    {gas: '5000000', memo: ''},
    action,
    signMsg => {
      const signature = signWithPrivateKey(
        signMsg,
        Buffer.from(privateKey, 'hex'),
      );
      return {
        signature,
        publicKey: Buffer.from(publicKey, 'hex'),
      };
    },
  );
  await cosmosResult.included();
  return cosmosResult.hash;
}

export async function cosmosFetch(url) {
  const response = await fetch(`${config.url}/${url}`)
    .then(cosmosRes => cosmosRes.json())
    .then(json => json.result);
  return response;
}
