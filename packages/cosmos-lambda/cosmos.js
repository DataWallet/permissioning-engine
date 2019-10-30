import fetch from 'isomorphic-fetch';
import {sha256} from 'js-sha256';

const fetchFromCosmos = async url => {
  const response = await fetch(url);
  if (response.ok) {
    return response.json();
  }

  const error = await response.text();
  throw error;
};

export const getLatestBlockHeight = async cosmosRestUrl => {
  const url = `${cosmosRestUrl}/blocks/latest`;
  const json = await fetchFromCosmos(url);
  return json.block.header.height;
};

const decodeTransactionHash = encodedHash => {
  return sha256(Buffer.from(encodedHash, 'base64'));
};

const getTransaction = async (hash, cosmosRestUrl) => {
  const url = `${cosmosRestUrl}/txs/${hash}`;
  const json = await fetchFromCosmos(url);
  return json.tx.value.msg;
};

export const getBlock = async (block, cosmosRestUrl) => {
  const url = `${cosmosRestUrl}/blocks/${block}`;
  const json = await fetchFromCosmos(url);
  const {txs} = json.block.data;
  const {time, height} = json.block_meta.header;
  let transactions = [];
  if (txs && txs.length > 0) {
    const decodedHashes = txs.map(decodeTransactionHash);
    transactions = await Promise.all(
      decodedHashes.map(hash => getTransaction(hash, cosmosRestUrl)),
    );
  }
  return {
    timestamp: time,
    transactions,
    blockHeight: height,
  };
};
