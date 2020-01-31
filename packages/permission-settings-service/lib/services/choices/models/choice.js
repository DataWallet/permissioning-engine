import {query as defaultQuery} from '@datawallet/common/node/postgres/query';

import {transformTuplesToParamTokens} from '@datawallet/common/node/postgres/insert';
import flatten from 'lodash/flatten';
import {postgresSchema} from '../../../config';

const choice = row => ({
  id: row.id,
  companyId: row.company_id,
  userId: row.user_id,
  choosableId: row.choosable_public_id,
  isOptedIn: row.is_opted_in,
  isDefault: row.is_default,
  txDetails: row.tx_details,
  cosmosSuccess: row.cosmos_success,
  cosmosError: row.cosmos_error,
  createdAt: row.created_at,
  blockHeight: row.block_height,
  cosmosSender: row.cosmos_sender,
  choosableType: row.choosable_type_id,
});

export async function createManyUseCase(
  {userId, companyId, useCases, isOptedIn: allIsOptedIn = undefined},
  query = defaultQuery,
) {
  const choices = useCases.map(({publicId, id, isOptedIn, isDefault}) => {
    let optIn;
    if (allIsOptedIn !== undefined) {
      optIn = allIsOptedIn;
    } else {
      optIn = isOptedIn;
    }

    return [userId, companyId, id, publicId, optIn, 'use_case', isDefault];
  });

  const result = await query(
    `INSERT INTO ${postgresSchema}choices
       (
         user_id,
         company_id,
         choosable_id,
         choosable_public_id,
         is_opted_in,
         choosable_type_id,
         is_default
       )
       VALUES ${transformTuplesToParamTokens(choices)}
       RETURNING *`,
    flatten(choices),
  );

  return result.rows.map(choice);
}

export async function createManyBusinessCategorySale(
  {userId, companyId, businessCategories, isOptedIn: allIsOptedIn = undefined},
  query = defaultQuery,
) {
  const choices = businessCategories.map(
    ({publicId, id, isOptedIn, isDefault}) => {
      let optIn;
      if (allIsOptedIn !== undefined) {
        optIn = allIsOptedIn;
      } else {
        optIn = isOptedIn;
      }

      return [
        userId,
        companyId,
        id,
        publicId,
        optIn,
        'business_category',
        isDefault,
      ];
    },
  );

  const result = await query(
    `INSERT INTO ${postgresSchema}choices
       (
         user_id,
         company_id,
         choosable_id,
         choosable_public_id,
         is_opted_in,
         choosable_type_id,
         is_default
       )
       VALUES ${transformTuplesToParamTokens(choices)}
       RETURNING *`,
    flatten(choices),
  );

  return result.rows.map(choice);
}

export async function getUseCaseChoicesByUserId(
  {userId, limit = 100},
  query = defaultQuery,
) {
  const result = await query(
    `
    SELECT *, uc.name as use_case_name, c.id as id, c.choosable_type_id
    FROM ${postgresSchema}choices c
    INNER JOIN ${postgresSchema}use_cases uc
      ON uc.id = c.choosable_id
    WHERE c.user_id = $1
    AND c.choosable_type_id = 'use_case'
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

export async function getBusinessCategoryChoicesByUserId(
  {userId, limit = 100},
  query = defaultQuery,
) {
  const result = await query(
    `
    SELECT *, bc.name as business_category_name, c.id as id, c.choosable_type_id
    FROM ${postgresSchema}choices c
    INNER JOIN ${postgresSchema}business_categories bc
      ON bc.id = c.choosable_id
    WHERE c.user_id = $1
    AND c.choosable_type_id = 'business_category'
    ORDER BY c.created_at DESC
    LIMIT $2
    `,
    [userId, limit],
  );

  return result.rows.map(row => ({
    ...choice(row),
    businessCategoryName: row.business_category_name,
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
    SELECT DISTINCT ON (c.choosable_public_id) *
    FROM ${postgresSchema}choices c
    WHERE c.user_id = $1
    AND c.choosable_type_id = 'use_case'
    AND c.choosable_public_id IN ${transformTuplesToParamTokens(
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
