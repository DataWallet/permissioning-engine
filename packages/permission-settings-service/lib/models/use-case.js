/* eslint-disable react-hooks/rules-of-hooks */

import {query as defaultQuery} from '@datawallet/common/node/postgres/query';
import {transformTuplesToParamTokens} from '@datawallet/common/node/postgres/insert';

import {postgresSchema} from '../config';

export const useCase = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    publicId: row.public_id,
    versionId: row.version_id,
    name: row.name,
    shortDescription: row.short_description,
    longDescription: row.long_description,
    defaultSetting: row.default_setting,
    warningMessage: row.warning_message,
    requiredMessage: row.required_message,
    displayOrder: row.display_order,
    isOptedIn: row.is_opted_in,
    txDetails: row.tx_details,
    cosmosSuccess: row.cosmos_success,
    cosmosError: row.cosmos_error,
    createdAt: row.created_at,
    dataPointGroups: row.data_point_groups,
  };
};

export async function create(
  {
    publicId,
    versionId,
    categoryId,
    name,
    shortDescription,
    longDescription,
    defaultSetting,
    warningMessage,
    requiredMessage,
    displayOrder,
  },
  query = defaultQuery,
) {
  const result = await query(
    `INSERT INTO ${postgresSchema}use_cases
      (
        public_id,
        version_id,
        category_id,
        name,
        short_description,
        long_description,
        default_setting,
        warning_message,
        required_message,
        display_order
      ) VALUES (
        $1,
        $2,
        $3,
        $4,
        $5,
        $6,
        $7,
        $8,
        $9,
        $10
      ) RETURNING *`,
    [
      publicId,
      versionId,
      categoryId,
      name,
      shortDescription,
      longDescription,
      defaultSetting,
      warningMessage,
      requiredMessage,
      displayOrder,
    ],
  );

  return useCase(result.rows[0]);
}

export async function getByCategoryId(
  categoryId,
  userId,
  query = defaultQuery,
) {
  const result = await query(
    `SELECT
       DISTINCT ON (uc.public_id)
         c.id AS choice_id,
         uc.public_id,
         uc.id,
         uc.name,
         uc.short_description,
         uc.long_description,
         uc.default_setting,
         uc.warning_message,
         uc.required_message,
         uc.display_order,
         c.is_opted_in,
         c.tx_details,
         c.cosmos_success,
         c.cosmos_error,
         c.created_at,
         jsonb_agg(
           json_build_object(
             'id', dpg.id,
             'name', dpg.name
           )
         ) as data_point_groups
       FROM
           ${postgresSchema}use_cases uc
           LEFT JOIN ${postgresSchema}choices c
              ON (
                c.choosable_public_id = uc.public_id
                AND c.user_id = $2
                AND c.choosable_type_id = 'use_case'
              )
           JOIN ${postgresSchema}data_point_groups_use_cases dpguc
               ON (dpguc.use_case_id = uc.id)
           JOIN ${postgresSchema}data_point_groups dpg
               ON (dpg.id = dpguc.data_point_group_id)
      WHERE uc.category_id = $1
      GROUP BY
        c.id,
        uc.public_id,
        uc.id,
        uc.name,
        uc.short_description,
        uc.long_description,
        uc.default_setting,
        uc.warning_message,
        uc.required_message,
        uc.display_order,
        c.is_opted_in,
        c.tx_details,
        c.cosmos_success,
        c.cosmos_error,
        c.created_at
      ORDER BY
       uc.public_id,
       c.created_at DESC;`,
    [categoryId, userId],
  );
  return result.rows.map(useCase);
}

export async function getAllByUserId(
  {companyId, userId},
  query = defaultQuery,
) {
  const result = await query(
    `SELECT
       DISTINCT ON (uc.public_id)
         c.id AS choice_id,
         uc.public_id,
         uc.id,
         uc.name,
         uc.short_description,
         uc.long_description,
         uc.default_setting,
         uc.warning_message,
         uc.required_message,
         uc.display_order,
         c.is_opted_in,
         c.tx_details,
         c.cosmos_success,
         c.cosmos_error,
         c.created_at,
         jsonb_agg(
           json_build_object(
             'id', dpg.id,
             'name', dpg.name
           )
         ) as data_point_groups
       FROM
           ${postgresSchema}use_cases uc
           LEFT OUTER JOIN ${postgresSchema}choices c
               ON (
                 c.choosable_public_id = uc.public_id
                 AND c.user_id = $2
                 AND c.choosable_type_id = 'use_case'
                )
           JOIN ${postgresSchema}data_point_groups_use_cases dpguc
               ON (dpguc.use_case_id = uc.id)
           JOIN ${postgresSchema}data_point_groups dpg
               ON (dpg.id = dpguc.data_point_group_id)
      WHERE uc.version_id = (
        SELECT versions.id
          FROM ${postgresSchema}versions
         WHERE versions.company_id = $1
         ORDER BY created_at DESC
         LIMIT 1
      )
      GROUP BY
        c.id,
        uc.public_id,
        uc.id,
        uc.name,
        uc.short_description,
        uc.long_description,
        uc.default_setting,
        uc.warning_message,
        uc.required_message,
        uc.display_order,
        c.is_opted_in,
        c.tx_details,
        c.cosmos_success,
        c.cosmos_error,
        c.created_at
      ORDER BY
       uc.public_id,
       c.created_at DESC;`,
    [companyId, userId],
  );

  return result.rows.map(useCase);
}

export async function getUseCasesForDataPointGroupIds(
  {dataPointGroupIds, companyId},
  query = defaultQuery,
) {
  const result = await query(
    `
      SELECT DISTINCT ON(uc.id, uc.public_id) uc.*
      FROM ${postgresSchema}use_cases uc
      JOIN ${postgresSchema}data_point_groups_use_cases dpg_uc
        ON dpg_uc.use_case_id = uc.id
      JOIN ${postgresSchema}data_point_groups dpg
        ON dpg.id = dpg_uc.data_point_group_id
      WHERE dpg.public_id IN ${transformTuplesToParamTokens([
        dataPointGroupIds,
      ])}
      AND uc.version_id = (
        SELECT versions.id
        FROM ${postgresSchema}versions
        WHERE versions.company_id = $${dataPointGroupIds.length + 1}
        ORDER BY created_at DESC
        LIMIT 1
      )
    `,
    [...dataPointGroupIds, companyId],
  );

  return result.rows.map(useCase);
}

export async function getByPublicIds(
  {publicIds, companyId},
  query = defaultQuery,
) {
  const result = await query(
    `
    SELECT DISTINCT ON(uc.id, uc.public_id) uc.*
    FROM ${postgresSchema}use_cases uc
    WHERE uc.public_id IN ${transformTuplesToParamTokens([publicIds])}
    AND uc.version_id = (
      SELECT versions.id
      FROM ${postgresSchema}versions
      WHERE versions.company_id = $${publicIds.length + 1}
      ORDER BY created_at DESC
      LIMIT 1
    )
  `,
    [...publicIds, companyId],
  );

  return result.rows.map(useCase);
}
