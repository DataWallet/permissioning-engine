import fetch from 'isomorphic-fetch';
import {createSignMessage, createSignature} from './signature';

const DEFAULT_GAS_PRICE = [{amount: (2.5e-8).toFixed(9), denom: `uatom`}];

// assert that a transaction was sent successful
function assertOk(res) {
  if (Array.isArray(res)) {
    if (res.length === 0) throw new Error(`Error sending transaction`);

    res.forEach(assertOk);
  }

  if (res.error) {
    throw new Error(res.error);
  }

  // Sometimes we get back failed transactions, which shows only by them having a `code` property
  if (res.code) {
    const rawLog = JSON.parse(res.raw_log);
    if (Array.isArray(rawLog)) {
      const messages = rawLog
        .filter(({log}) => log !== '')
        .map(({log}) => JSON.parse(log).message)
        .join(', ');
      throw new Error(messages);
    } else {
      throw new Error(rawLog.message);
    }
  }

  if (!res.txhash) {
    const rawLog = JSON.parse(res.raw_log);
    if (Array.isArray(rawLog)) {
      const messages = rawLog.map(({log}) => log).join(', ');
      throw new Error(messages);
    } else {
      throw new Error(rawLog.message);
    }
  }

  return res;
}

// attaches the request meta data to the message
export function createStdTx({gas, gasPrices, memo}, messages) {
  const fees = gasPrices
    .map(({amount, denom}) => ({
      amount: String(Math.round(amount * gas)),
      denom,
    }))
    .filter(({amount}) => amount > 0);
  return {
    msg: Array.isArray(messages) ? messages : [messages],
    fee: {
      amount: fees.length > 0 ? fees : null,
      gas,
    },
    signatures: null,
    memo,
  };
}

// adds the signature object to the tx
function createSignedTransactionObject(tx, signature) {
  return {
    ...tx,
    signatures: [signature],
  };
}

export async function createSignedTransaction(
  {gas, gasPrices = DEFAULT_GAS_PRICE, memo = ``},
  messages,
  signer,
  chainId,
  accountNumber,
  sequence,
) {
  // sign transaction
  const stdTx = createStdTx({gas, gasPrices, memo}, messages);
  const signMessage = createSignMessage(stdTx, {
    sequence,
    accountNumber,
    chainId,
  });
  let signature;
  let publicKey;
  try {
    ({signature, publicKey} = await signer(signMessage));
  } catch (err) {
    throw new Error(`Signing failed: ${err.message}`);
  }

  const signatureObject = createSignature(
    signature,
    sequence,
    accountNumber,
    publicKey,
  );
  const signedTx = createSignedTransactionObject(stdTx, signatureObject);
  return signedTx;
}

// the broadcast body consists of the signed tx and a return type
// returnType can be block (inclusion in block), async (right away), sync (after checkTx has passed)
function createBroadcastBody(signedTx, returnType) {
  return JSON.stringify({
    tx: signedTx,
    mode: returnType,
  });
}

export default async function send(
  {gas, gasPrices = DEFAULT_GAS_PRICE, memo = ``},
  messages,
  signer,
  cosmosRESTURL,
  chainId,
  accountNumber,
  sequence,
) {
  const signedTx = await createSignedTransaction(
    {gas, gasPrices, memo},
    messages,
    signer,
    chainId,
    accountNumber,
    sequence,
  );

  // broadcast transaction with signatures included
  const body = createBroadcastBody(signedTx, 'block');
  const res = await fetch(`${cosmosRESTURL}/txs`, {
    method: `POST`,
    body,
  })
    .then(res => res.json())
    .then(assertOk);

  return res.txhash;
}
