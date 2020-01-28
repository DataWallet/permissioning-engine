import {query as defaultQuery} from '@datawallet/common/node/postgres/query';

import {transformTuplesToParamTokens} from '@datawallet/common/node/postgres/insert';
import flatten from 'lodash/flatten';
import {postgresSchema} from '../../../config';

const choice = row => ({
  id: row.id,
  companyId: row.company_id,
  userId: row.user_id,
  useCaseId: row.use_case_id,
  useCasePublicId: row.use_case_public_id,
  isOptedIn: row.is_opted_in,
  txDetails: row.tx_details,
  cosmosSuccess: row.cosmos_success,
  cosmosError: row.cosmos_error,
  createdAt: row.created_at,
  blockHeight: row.block_height,
  cosmosSender: row.cosmos_sender,
});

export async function createOne(
  {userId, companyId, useCasePublicId, isOptedIn, useCaseId},
  query = defaultQuery,
) {
  const result = await query(
    `INSERT INTO ${postgresSchema}choices
       (
         user_id,
         company_id,
         use_case_public_id,
         is_opted_in,
         use_case_id
       ) VALUES (
         $1,
         $2,
         $3,
         $4,
         $5
       ) RETURNING *`,
    [userId, companyId, useCasePublicId, isOptedIn, useCaseId],
  );

  return choice(result.rows[0]);
}

export async function createMany(
  {userId, companyId, useCases, isOptedIn: allIsOptedIn = undefined},
  query = defaultQuery,
) {
  const choices = useCases.map(({publicId, id, isOptedIn}) => {
    let optIn;
    if (allIsOptedIn !== undefined) {
      optIn = allIsOptedIn;
    } else {
      optIn = isOptedIn;
    }

    return [userId, companyId, id, publicId, optIn];
  });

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

  return result.rows.map(choice);
}

export async function getChoicesByUserId(
  {userId, limit = 100},
  query = defaultQuery,
) {
  const result = await query(
    `
    SELECT *, uc.name as use_case_name, c.id as id
    FROM ${postgresSchema}choices c
    INNER JOIN ${postgresSchema}use_cases uc
      ON uc.id = c.use_case_id
    WHERE c.user_id = $1
    ORDER BY c.created_at DESC
    LIMIT $2
    `,
    [userId, limit],
  );

  return result.rows.map(row => ({
    ...choice(row),
    useCaseName: row.use_case_name,
  }));
}

export async function getChoicesByUserIdAndUseCasePublicId(
  {userId, useCasePublicIds},
  query = defaultQuery,
) {
  if (useCasePublicIds.length === 0) {
    return [];
  }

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

export async function updateTxDetails(
  {choiceId, txDetails},
  query = defaultQuery,
) {
  await query(
    `UPDATE ${postgresSchema}choices
        SET tx_details = $1
      WHERE id = $2`,
    [txDetails, choiceId],
  );
}
