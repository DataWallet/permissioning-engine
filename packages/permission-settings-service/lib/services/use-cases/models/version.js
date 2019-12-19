import {query as defaultQuery} from '@datawallet/common/node/postgres/query';

import {postgresSchema} from '../../../config';

const version = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    companyId: row.company_id,
    createdAt: row.created_at,
  };
};

// eslint-disable-next-line import/prefer-default-export
export async function create({companyId}, query = defaultQuery) {
  const result = await query(
    `INSERT INTO ${postgresSchema}versions
      (
        company_id
      ) VALUES (
        $1
      ) RETURNING *`,
    [companyId],
  );

  return version(result.rows[0]);
}
