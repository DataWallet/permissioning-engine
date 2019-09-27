import {query} from '../services/database/query';

/**
 *
 * @typedef {{
 * id: string
 * cosmosAddress: string
 * publicKey: string
 * privateKey: string
 * }} User
 *
 * @returns {User}
 */
const user = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    cosmosAddress: row.cosmosAddress,
    publicKey: row.publicKey,
    privateKey: row.privateKey,
  };
};

export const getAll = async () => {
  const result = await query('SELECT * FROM users');
  return result.rows.map(user);
};

export const getOne = async id => {
  const result = await query(`SELECT * FROM users WHERE id = $1`, [id]);
  return user(result.rows[0]);
};

export async function createUser({id, cosmosAddress, publicKey, privateKey}) {
  if (!id) {
    throw new Error('`id` is mandatory');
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
    `INSERT INTO server.users
      (id, cosmosAddress, publicKey, privateKey)
      VALUES (
        $1,
        $2,
        $3,
        $4
      )`,
    [id, cosmosAddress, publicKey, privateKey],
  );
}
