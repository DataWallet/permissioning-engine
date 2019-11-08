/* eslint-disable import/prefer-default-export */
export async function getTransaction(cosmosFetch, transactionHash) {
  return cosmosFetch(`txs/${transactionHash}`);
}
