import {query} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * userId: string
 * cosmosAddress: string
 * publicKey: string
 * privateKey: string
 * }} Wallet
 *
 * @returns {Wallet}
 */
const wallet = row => {
  if (!row) {
    return null;
  }

  return {
    userId: row.user_id,
    cosmosAddress: row.cosmos_address,
    publicKey: row.public_key,
    privateKey: row.private_key,
  };
};

export const getOne = async userId => {
  const result = await query(
    `SELECT * FROM ${postgresSchema}wallets WHERE user_id = $1`,
    [userId],
  );
  return wallet(result.rows[0]);
};

export const getAll = async () => {
  const result = await query(`SELECT * FROM ${postgresSchema}wallets`);
  return result.rows.map(wallet);
};

export async function createWallet(
  userId,
  cosmosAddress,
  publicKey,
  privateKey,
) {
  if (!userId) {
    throw new Error('`userId` is mandatory');
  }
  if (!cosmosAddress) {
    throw new Error('`cosmosAddress` is mandatory');
  }
  if (!publicKey) {
    throw new Error('`publicKey` is mandatory');
  }
  if (!privateKey) {
    throw new Error('`privateKey` is mandatory');
  }

  await query(
    `INSERT INTO ${postgresSchema}wallets
      (user_id, cosmos_address, public_key, private_key)
      VALUES (
        $1,
        $2,
        $3,
        $4
      )`,
    [userId, cosmosAddress, publicKey, privateKey],
  );
}
