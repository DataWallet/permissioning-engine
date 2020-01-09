import {signWithPrivateKey, getNewWalletFromSeed} from './keys';
import Cosmos from './api';

const adminMnemonic =
  'grid swing chef extend cup online cable discover pair arrange siren wire rotate leaf record poet nerve disagree cinnamon noble gas six replace forest';
export const adminData = getNewWalletFromSeed(adminMnemonic);

const cosmosInstances = {};
const writeBatches = {};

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

const BATCH_TIMEOUT = 1000;
/**
 * @param {*} cosmosRestUrl the cluster url to initialise sendSignedMessage with
 */
export function sendSignedMessageFactory({
  cosmosRestUrl,
  companyId,
  batchTimeout = BATCH_TIMEOUT,
}) {
  if (!cosmosInstances[cosmosRestUrl]) {
    cosmosInstances[cosmosRestUrl] = new Cosmos(cosmosRestUrl, 'engine');
  }
  if (!writeBatches[cosmosRestUrl]) {
    writeBatches[cosmosRestUrl] = {};
  }

  /**
   * @param {*} message the message to send to cosmos
   * @param {*} wallet the wallet to sign the tx with
   * @returns {Promise<string>} the hash of the transaction
   */
  function sendSignedMessage(message, wallet = adminData) {
    const {cosmosAddress, publicKey, privateKey} = wallet;

    if (!writeBatches[cosmosRestUrl][cosmosAddress]) {
      writeBatches[cosmosRestUrl][cosmosAddress] = {
        timeout: null,
        messages: [],
      };
    }
    const batch = writeBatches[cosmosRestUrl][cosmosAddress];

    const enrichedMessages = enrichCosmosMessageWithProperties(message, {
      companyId,
      sender: cosmosAddress,
    });

    // eslint-disable-next-line no-async-promise-executor
    return new Promise((resolve, reject) => {
      batch.messages.push({
        done: resolve,
        fail: reject,
        messages: enrichedMessages,
      });
      if (batch.timeout) {
        return;
      }

      const write = async () => {
        const sendableMessages = [];
        while (batch.messages.length) {
          sendableMessages.push(batch.messages.shift());
        }

        try {
          // eslint-disable-next-line no-await-in-loop
          const hash = await cosmosInstances[cosmosRestUrl].send(
            cosmosAddress,
            {gas: '5000000', memo: ''},
            sendableMessages.reduce(
              (accum, {messages}) => accum.concat(messages),
              [],
            ),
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
          sendableMessages.forEach(({done}) => done(hash));
        } catch (e) {
          sendableMessages.forEach(({fail}) => fail(e));
        } finally {
          if (batch.messages.length > 0) {
            batch.timeout = setTimeout(() => write(), batchTimeout);
          }

          delete writeBatches[cosmosRestUrl][cosmosAddress];
        }
      };

      batch.timeout = setTimeout(write, batchTimeout);
    });
  }
  return sendSignedMessage;
}
