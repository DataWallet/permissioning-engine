import {signWithPrivateKey, getNewWalletFromSeed} from '@lunie/cosmos-keys';
import Cosmos from '@lunie/cosmos-api/src';

const adminMnemonic =
  'grid swing chef extend cup online cable discover pair arrange siren wire rotate leaf record poet nerve disagree cinnamon noble gas six replace forest';
export const adminData = getNewWalletFromSeed(adminMnemonic);

const cosmosInstances = {};

/**
 * @param {*} cosmosRestUrl the cluster url to initialise sendSignedMessage with
 */
export function sendSignedMessageFactory({cosmosRestUrl, companyId}) {
  /**
   * @param {*} message the message to send to cosmos
   * @param {*} wallet the wallet to sign the tx with
   * @returns {Promise<string>} the hash of the transaction
   */
  async function sendSignedMessage(message, wallet = adminData) {
    if (!cosmosInstances[cosmosRestUrl]) {
      cosmosInstances[cosmosRestUrl] = new Cosmos(cosmosRestUrl, 'engine');
    }

    const messageArray = Array.isArray(message) ? message : [message];
    const enrichedMessages = messageArray.map(({value, ...rest}) => ({
      ...rest,
      value: {
        ...value,
        companyId,
        sender: wallet.cosmosAddress,
      },
    }));

    const {cosmosAddress, publicKey, privateKey} = wallet;
    const cosmosResult = await cosmosInstances[cosmosRestUrl].send(
      cosmosAddress,
      {gas: '5000000', memo: ''},
      enrichedMessages,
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

  return sendSignedMessage;
}
