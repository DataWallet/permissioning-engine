import {getNewWalletFromSeed, getSeed} from '@lunie/cosmos-keys';

export default function storage(storageImplementation) {
  return async function get(id) {
    const value = await storageImplementation.get(id);
    if (value) {
      return value;
    }

    const seed = getSeed();
    const wallet = getNewWalletFromSeed(seed);
    await storageImplementation.set(id, wallet);
    return wallet;
  };
}
