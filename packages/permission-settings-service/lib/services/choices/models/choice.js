import {query as defaultQuery} from '@datawallet/common/node/postgres/query';

import {postgresSchema} from '../../../config';

const choice = row => ({
  id: row.id,
  companyId: row.company_id,
  userId: row.user_id,
  useCasePublicId: row.use_case_public_id,
  isOptedIn: row.is_opted_in,
  txHash: row.tx_hash,
  cosmosSuccess: row.cosmos_success,
  cosmosError: row.cosmos_error,
  createdAt: row.created_at,
});

// eslint-disable-next-line import/prefer-default-export
export async function create(
  {userId, companyId, useCasePublicId, isOptedIn},
  query = defaultQuery,
) {
  const result = await query(
    `INSERT INTO ${postgresSchema}choices
       (
         user_id,
         company_id,
         use_case_public_id,
         is_opted_in
       ) VALUES (
         $1,
         $2,
         $3,
         $4
       ) RETURNING *`,
    [userId, companyId, useCasePublicId, isOptedIn],
  );

  return choice(result.rows[0]);
}
