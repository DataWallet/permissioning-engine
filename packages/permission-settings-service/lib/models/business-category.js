import {query as defaultQuery} from '@datawallet/common/node/postgres/query';

import {THIRD_PARTY_TYPES} from '@datawallet/constants/ccpa';
import {postgresSchema} from '../config';

export const businessCategory = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    publicId: row.public_id,
    versionId: row.version_id,
    name: row.name,
    description: row.description,
    type: row.business_category_type,
  };
};

export const businessCategoryWithChoices = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    publicId: row.public_id,
    versionId: row.version_id,
    name: row.name,
    description: row.description,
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
  {publicId, versionId, name, description, displayOrder},
  query = defaultQuery,
) {
  const result = await query(
    `INSERT INTO ${postgresSchema}business_categories
      (
        public_id,
        version_id,
        name,
        description,
        display_order
      ) VALUES (
        $1,
        $2,
        $3,
        $4,
        $5
      ) RETURNING *`,
    [publicId, versionId, name, description, displayOrder],
  );

  return businessCategory(result.rows[0]);
}

export async function addToDataPointGroup(
  {dataPointGroupId, businessCategoryId, businessCategoryType},
  query = defaultQuery,
) {
  await query(
    `INSERT INTO ${postgresSchema}business_categories_data_point_groups
       (
         data_point_group_id,
         business_category_id,
         business_category_type
       ) VALUES (
         $1,
         $2,
         $3
       )`,
    [dataPointGroupId, businessCategoryId, businessCategoryType],
  );
}

export async function getAllByUserId(
  {companyId, userId, type = THIRD_PARTY_TYPES.BUYERS},
  query = defaultQuery,
) {
  const result = await query(
    `SELECT
       DISTINCT ON (bc.public_id) c.id AS choice_id,
       bc.public_id,
       bc.id,
       bc.name,
       bc.description,
       bc.display_order,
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
           ${postgresSchema}business_categories bc
           LEFT OUTER JOIN ${postgresSchema}choices c
               ON (
                 c.choosable_public_id = bc.public_id
                 AND c.user_id = $2
                 AND c.choosable_type_id = 'business_category'
               )
           JOIN ${postgresSchema}business_categories_data_point_groups bc_dpg
               ON (bc_dpg.business_category_id = bc.id)
           JOIN ${postgresSchema}data_point_groups dpg
               ON (dpg.id = bc_dpg.data_point_group_id)
      WHERE bc.version_id = (
        SELECT versions.id
          FROM ${postgresSchema}versions
         WHERE versions.company_id = $1
         ORDER BY created_at DESC
         LIMIT 1
      )
        AND bc_dpg.business_category_type = $3
      GROUP BY
             c.id,
             bc.public_id,
             bc.id,
             bc.name,
             bc.description,
             bc.display_order,
             c.is_opted_in,
             c.tx_details,
             c.cosmos_success,
             c.cosmos_error,
             c.created_at
      ORDER BY
            bc.public_id,
            c.created_at DESC;`,
    [companyId, userId, type],
  );

  return result.rows.map(businessCategoryWithChoices);
}
