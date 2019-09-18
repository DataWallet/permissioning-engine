import {signWithPrivateKey, getNewWalletFromSeed} from '@lunie/cosmos-keys';
import Cosmos from '@lunie/cosmos-api/src';

import * as config from '../config';

const cosmos = new Cosmos(config.cosmosRestUrl, 'engine');
const adminMnemonic =
  'grid swing chef extend cup online cable discover pair arrange siren wire rotate leaf record poet nerve disagree cinnamon noble gas six replace forest';
export const adminData = getNewWalletFromSeed(adminMnemonic);

export default async function sendSignedMessage(action) {
  const {cosmosAddress, publicKey, privateKey} = adminData;

  const cosmosResult = await cosmos.send(
    cosmosAddress,
    {gas: '200000', memo: ''},
    [
      {
        ...action,
      },
    ],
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
