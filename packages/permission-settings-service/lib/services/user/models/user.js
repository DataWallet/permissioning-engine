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

export function createIfNotExists({userId}) {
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
        id
      ) VALUES (
        $1
      ) RETURNING *`,
      [userId],
    );

    return user(result.rows[0]);
  });
}

export function updatePrivateKey({userId, privateKey}) {
  return query(
    `
    UPDATE ${postgresSchema}users
      SET private_key = $1
      WHERE id = $2
  `,
    [privateKey, userId],
  );
}

export async function getPrivateKey({userId}) {
  const result = await query(
    `SELECT * FROM ${postgresSchema}users
      WHERE id = $1`,
    [userId],
  );
  return result.rows[0].private_key;
}
