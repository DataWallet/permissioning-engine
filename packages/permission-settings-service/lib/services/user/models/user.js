import {withTransaction, query} from '@datawallet/common/node/postgres/query';

import {postgresSchema} from '../../../config';

const user = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    createdAt: row.created_at,
  };
};

export function createIfNotExists({userId, privateKey}) {
  return withTransaction(async q => {
    const existsResult = await q(
      `SELECT id, created_at
       FROM ${postgresSchema}users
      WHERE id = $1
      LIMIT 1`,
      [userId],
    );

    if (existsResult.rows[0]) {
      return user(existsResult.rows[0]);
    }

    const result = await q(
      `INSERT INTO ${postgresSchema}users
      (
        id,
        private_key
      ) VALUES (
        $1,
        $2
      ) RETURNING id, created_at`,
      [userId, privateKey],
    );

    return user(result.rows[0]);
  });
}

export async function getPrivateKey({userId}) {
  const result = await query(
    `SELECT * FROM ${postgresSchema}users
      WHERE id = $1`,
    [userId],
  );
  return result.rows[0].private_key;
}
