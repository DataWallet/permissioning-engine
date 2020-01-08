import {signWithPrivateKey, getNewWalletFromSeed} from './keys';
import Cosmos from './api';

const adminMnemonic =
  'grid swing chef extend cup online cable discover pair arrange siren wire rotate leaf record poet nerve disagree cinnamon noble gas six replace forest';
export const adminData = getNewWalletFromSeed(adminMnemonic);

const cosmosInstances = {};
const writeQueues = {};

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
  if (!cosmosInstances[cosmosRestUrl]) {
    cosmosInstances[cosmosRestUrl] = new Cosmos(cosmosRestUrl, 'engine');
  }
  if (!writeQueues[cosmosRestUrl]) {
    writeQueues[cosmosRestUrl] = {};
  }

  /**
   * @param {*} message the message to send to cosmos
   * @param {*} wallet the wallet to sign the tx with
   * @returns {Promise<string>} the hash of the transaction
   */
  function sendSignedMessage(message, wallet = adminData) {
    const {cosmosAddress, publicKey, privateKey} = wallet;

    if (!writeQueues[cosmosRestUrl][cosmosAddress]) {
      writeQueues[cosmosRestUrl][cosmosAddress] = [];
    }
    const writeQueue = writeQueues[cosmosRestUrl][cosmosAddress];

    const enrichedMessages = enrichCosmosMessageWithProperties(message, {
      companyId,
      sender: cosmosAddress,
    });

    // eslint-disable-next-line no-async-promise-executor
    return new Promise(async (resolve, reject) => {
      writeQueue.push({
        done: resolve,
        messages: enrichedMessages,
      });
      if (writeQueue.length > 1) {
        return;
      }

      while (writeQueue.length) {
        const {done, messages} = writeQueue[0];
        try {
          // eslint-disable-next-line no-await-in-loop
          const hash = await cosmosInstances[cosmosRestUrl].send(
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
          done(hash);
        } catch (e) {
          reject(e);
        } finally {
          writeQueue.shift();
        }
      }
    });
  }

  return sendSignedMessage;
}
