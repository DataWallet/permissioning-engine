import cosmosFetch from '../services/cosmos/cosmos-fetch';

/* eslint-disable import/prefer-default-export */
export async function getTransaction(transactionHash) {
  return cosmosFetch(`txs/${transactionHash}`);
}
