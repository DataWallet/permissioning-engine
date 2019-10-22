import fetch from 'isomorphic-fetch';
import {sha256} from 'js-sha256';

const fetchFromCosmos = async url => {
  const response = await fetch(url);
  if (response.ok) {
    return response.json();
  }
  throw response.text();
};

export const getLatestBlockHeight = async cosmosUrl => {
  const url = `${cosmosUrl}/blocks/latest`;
  const json = await fetchFromCosmos(url);
  return json.block.header.height;
};

const decodeTransactionHash = encodedHash => {
  return sha256(Buffer.from(encodedHash, 'base64'));
};

const getTransaction = async (hash, cosmosUrl) => {
  const url = `${cosmosUrl}/txs/${hash}`;
  const json = await fetchFromCosmos(url);
  return json.tx.value.msg;
};

export const getBlock = async (height, cosmosUrl) => {
  const url = `${cosmosUrl}/blocks/${height}`;
  const json = await fetchFromCosmos(url);
  const {txs} = json.block.data;
  const {time} = json.block_meta.header;
  let transactions = [];
  if (txs && txs.length > 0) {
    const decodedHashes = await Promise.all(txs.map(decodeTransactionHash));
    transactions = await Promise.all(
      decodedHashes.map(hash => getTransaction(hash, cosmosUrl)),
    );
  }
  return {
    timestamp: time,
    transactions,
  };
};
