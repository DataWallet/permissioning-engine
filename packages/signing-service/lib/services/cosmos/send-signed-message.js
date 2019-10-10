import {signWithPrivateKey, getNewWalletFromSeed} from '@lunie/cosmos-keys';
import Cosmos from '@lunie/cosmos-api/src';

import * as config from '../../config';

const adminMnemonic =
  'grid swing chef extend cup online cable discover pair arrange siren wire rotate leaf record poet nerve disagree cinnamon noble gas six replace forest';
export const adminData = getNewWalletFromSeed(adminMnemonic);

const cosmosInstances = {};

// todo: pass wallet and rethink how we build messages with Sender
export default async function sendSignedMessage(
  action,
  wallet = adminData,
  cosmosRestUrl,
) {
  let cosmos = cosmosInstances[cosmosRestUrl];
  if (!cosmos) {
    cosmosInstances[cosmosRestUrl] = new Cosmos(config.cosmosRestUrl, 'engine');
    cosmos = cosmosInstances[cosmosRestUrl];
  }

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
