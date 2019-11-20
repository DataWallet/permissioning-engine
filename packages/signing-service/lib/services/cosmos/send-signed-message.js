import {signWithPrivateKey, getNewWalletFromSeed} from '@lunie/cosmos-keys';
import Cosmos from '@lunie/cosmos-api/src';

const adminMnemonic =
  'grid swing chef extend cup online cable discover pair arrange siren wire rotate leaf record poet nerve disagree cinnamon noble gas six replace forest';
export const adminData = getNewWalletFromSeed(adminMnemonic);

const cosmosInstances = {};

/**
 * Adds props to the `value` property of a cosmos message
 *
 * @param {any[]|any} message
 * @param {[x: string]: string} props
 * @returns {any[]}
 */
function enrichCosmosMessageWithProperties(message, props) {
  const messageArray = Array.isArray(message) ? message : [message];
  return messageArray.map(({value, ...rest}) => ({
    ...rest,
    value: {
      ...value,
      ...props,
    },
  }));
}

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

    const {cosmosAddress, publicKey, privateKey} = wallet;
    const messages = enrichCosmosMessageWithProperties(message, {
      companyId,
      sender: cosmosAddress,
    });

    const cosmosResult = await cosmosInstances[cosmosRestUrl].send(
      cosmosAddress,
      {gas: '5000000', memo: ''},
      messages,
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
