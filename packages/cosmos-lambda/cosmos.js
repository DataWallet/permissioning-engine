import fetch from 'isomorphic-fetch';
import {sha256} from 'js-sha256';
import {server} from './config';

export const getLatestBlockHeight = async () => {
  const url = `${server.cosmosUrl}/blocks/latest`;
  return fetch(url)
    .then(response => {
      if (response.ok) {
        return response.json();
      }
      return response.text().then(text => {
        throw text;
      });
    })
    .then(async json => {
      return json.block.header.height;
    });
};

const decodeTransactionHash = encodedHash => {
  return sha256(Buffer.from(encodedHash, 'base64'));
};

const getTransaction = async hash => {
  return fetch(`${server.cosmosUrl}/txs/${hash}`)
    .then(response => {
      if (response.ok) {
        return response.json();
      }
      return response.text().then(text => {
        throw text;
      });
    })
    .then(json => {
      return json.tx.value.msg;
    });
};

export const getBlock = async height => {
  const url = `${server.cosmosUrl}/blocks/${height}`;
  return fetch(url)
    .then(response => {
      if (response.ok) {
        return response.json();
      }
      return response.text().then(text => {
        throw text;
      });
    })
    .then(async json => {
      const {txs} = json.block.data;
      const {time} = json.block_meta.header;
      let transactions = [];
      if (txs && txs.length > 0) {
        const decodedHashes = await Promise.all(txs.map(decodeTransactionHash));
        transactions = await Promise.all(decodedHashes.map(getTransaction));
      }
      return {
        timestamp: time,
        transactions,
      };
    });
};
