import {getNewWallet} from '@lunie/cosmos-keys';

/* eslint-disable import/prefer-default-export */
export async function generateWallet() {
  return getNewWallet();
}
