import {getNewWalletFromSeed, getSeed} from '@lunie/cosmos-keys';

export default function storage(storageImplementation) {
  return async function get(id) {
    const value = await storageImplementation.get(id);
    console.log(value);
    if (value) {
      return value;
    }

    const seed = getSeed(32);
    const wallet = getNewWalletFromSeed(seed);
    await storageImplementation.set(id, wallet);
    return wallet;
  };
}
