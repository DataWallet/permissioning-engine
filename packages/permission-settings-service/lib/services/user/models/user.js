import {withTransaction} from '@datawallet/common/node/postgres/query';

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

// eslint-disable-next-line import/prefer-default-export
export function createIfNotExists({userId}) {
  return withTransaction(async query => {
    const existsResult = await query(
      `SELECT id, created_at
       FROM ${postgresSchema}users
      WHERE id = $1
      LIMIT 1`,
      [userId],
    );

    if (existsResult.rows[0]) {
      return [user(existsResult.rows[0]), false];
    }

    const result = await query(
      `INSERT INTO ${postgresSchema}users
      (
        id
      ) VALUES (
        $1
      ) RETURNING *`,
      [userId],
    );

    return [user(result.rows[0]), true];
  });
}
