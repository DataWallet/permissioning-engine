import {query as defaultQuery} from '@datawallet/common/node/postgres/query';

import {postgresSchema} from '../../../config';

const company = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    jwks: row.jwks,
  };
};

export async function create({id}, query = defaultQuery) {
  const result = await query(
    `INSERT INTO ${postgresSchema}companies
      (
        id
      ) VALUES (
        $1
      ) RETURNING *`,
    [id],
  );

  return company(result.rows[0]);
}

export async function getOne(id, query = defaultQuery) {
  const result = await query(
    `SELECT id, jwks
       FROM ${postgresSchema}companies
      WHERE id = $1`,
    [id],
  );

  return company(result.rows[0]);
}

export async function createIfNotExists(id, query = defaultQuery) {
  const fromDb = await getOne(id, query);
  if (!fromDb) {
    return create({id}, query);
  }
  return fromDb;
}
