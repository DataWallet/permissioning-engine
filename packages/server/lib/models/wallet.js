import {query} from '../services/database/query';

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

export const getAll = async () => {
  const result = await query('SELECT * FROM server.wallets');
  return result.rows.map(wallet);
};

export const getOne = async id => {
  const result = await query(`SELECT * FROM server.wallets WHERE id = $1`, [
    id,
  ]);
  return wallet(result.rows[0]);
};

export async function createWallet({
  userId,
  cosmosAddress,
  publicKey,
  privateKey,
}) {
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
    `INSERT INTO server.wallets
      (user_id, cosmosAddress, publicKey, privateKey)
      VALUES (
        $1,
        $2,
        $3,
        $4
      )`,
    [userId, cosmosAddress, publicKey, privateKey],
  );
}
