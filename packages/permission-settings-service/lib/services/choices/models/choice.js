import {query as defaultQuery} from '@datawallet/common/node/postgres/query';

import {transformTuplesToParamTokens} from '@datawallet/common/node/postgres/insert';
import flatten from 'lodash/flatten';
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

export async function createOne(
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

export async function createMany(
  {userId, companyId, useCases, isOptedIn},
  query = defaultQuery,
) {
  const choices = useCases.map(({publicId, id}) => [
    userId,
    companyId,
    id,
    publicId,
    isOptedIn,
  ]);

  const result = await query(
    `INSERT INTO ${postgresSchema}choices
       (
         user_id,
         company_id,
         use_case_id,
         use_case_public_id,
         is_opted_in
       )
       VALUES ${transformTuplesToParamTokens(choices)}
       RETURNING *`,
    flatten(choices),
  );

  return choice(result.rows[0]);
}

export async function getChoicesByUserId(
  {userId, limit = 100},
  query = defaultQuery,
) {
  const result = await query(
    `
    SELECT *, uc.name as useCaseName
    FROM ${postgresSchema}choices c
    INNER JOIN ${postgresSchema}use_cases uc
      ON uc.public_id = c.use_case_public_id
    WHERE c.user_id = $1
    LIMIT $2
    `,
    [userId, limit],
  );

  return result.rows.map(row => ({
    ...choice(row),
    useCaseName: row.useCaseName,
  }));
}

export async function getChoicesByUserIdAndUseCasePublicId(
  {userId, useCasePublicIds},
  query = defaultQuery,
) {
  const result = await query(
    `
    SELECT DISTINCT ON (c.use_case_public_id) *
    FROM ${postgresSchema}choices c
    WHERE c.user_id = $1
    AND c.use_case_public_id IN ${transformTuplesToParamTokens(
      [useCasePublicIds],
      {startAfter: 1},
    )}
    ORDER BY c.use_case_public_id, c.created_at DESC
    `,
    [userId].concat(useCasePublicIds),
  );

  return result.rows.map(choice);
}
