import cosmosFetch from '../services/cosmos/cosmos-fetch';

/* eslint-disable import/prefer-default-export */
export async function getTransaction(clusterUrl, transactionHash) {
  return cosmosFetch(clusterUrl, `txs/${transactionHash}`);
}
