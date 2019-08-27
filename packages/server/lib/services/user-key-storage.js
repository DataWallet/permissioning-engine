import {getNewWallet, getCosmosAddress} from '@lunie/cosmos-keys';
import redis from './redis';

const COSMOS_PRIVATE_KEY_HEX_LENGTH = 64;
const KEYS_HASH_KEY = 'user-keys';

export async function createUser(userId) {
  if (await redis.hexists(KEYS_HASH_KEY, userId)) {
    return false;
  }

  const {privateKey, publicKey} = getNewWallet();

  await redis.hset(KEYS_HASH_KEY, userId, privateKey + publicKey);

  return true;
}

export async function getUser(userId) {
  const keyPair = await redis.hget(KEYS_HASH_KEY, userId);
  if (!keyPair) {
    return null;
  }

  const privateKey = keyPair.substring(0, COSMOS_PRIVATE_KEY_HEX_LENGTH);
  const publicKey = keyPair.substring(COSMOS_PRIVATE_KEY_HEX_LENGTH);

  return {
    privateKey,
    publicKey,
    cosmosAddress: getCosmosAddress(publicKey),
  };
}
