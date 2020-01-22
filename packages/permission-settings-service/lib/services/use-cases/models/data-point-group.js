import {query as defaultQuery} from '@datawallet/common/node/postgres/query';
import {transformTuplesToParamTokens} from '@datawallet/common/node/postgres/insert';

import {postgresSchema} from '../../../config';
import {dataSource} from './data-source';
import {businessCategory} from './business-category';

export const dataPointGroup = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    publicId: row.public_id,
    versionId: row.version_id,
    name: row.name,
    ccpaPiTag: row.ccpa_pi_tag,
    requiredMessage: row.required_message,
    buyers: row.buyers || [],
    shares: row.shares || [],
    externalId: row.external_id,
    description: row.description,
    displayOrder: row.displayOrder,
    dataSources: (row.data_sources || []).map(dataSource),
    businessCategories: (row.business_categories || []).map(businessCategory),
    optedIn: row.is_opted_in,
  };
};

export async function create(
  {
    publicId,
    versionId,
    name,
    description,
    ccpaPITag,
    externalId,
    displayOrder,
    requiredMessage,
    buyers,
    shares,
  },
  query = defaultQuery,
) {
  const result = await query(
    `INSERT INTO ${postgresSchema}data_point_groups
      (
        public_id,
        version_id,
        name,
        description,
        ccpa_pi_tag,
        external_id,
        display_order,
        required_message,
        buyers,
        shares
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
      name,
      description,
      ccpaPITag,
      externalId,
      displayOrder,
      requiredMessage,
      buyers,
      shares,
    ],
  );

  return dataPointGroup(result.rows[0]);
}

export async function addToUseCase(
  {useCaseId, dataPointGroupId},
  query = defaultQuery,
) {
  await query(
    `INSERT INTO ${postgresSchema}data_point_groups_use_cases
       (
         use_case_id,
         data_point_group_id
       ) VALUES (
         $1,
         $2
       )`,
    [useCaseId, dataPointGroupId],
  );
}

export async function getDataPointGroups(
  {companyId, userId},
  query = defaultQuery,
) {
  const result = await query(
    `SELECT DISTINCT ON (dpg.public_id)
            dpg.id,
            dpg.public_id,
            dpg.name,
            dpg.description,
            dpg.ccpa_pi_tag,
            dpg.external_id,
            dpg.buyers,
            dpg.shares,
            dpg.display_order,
            dpg.required_message,
            c.is_opted_in,
            jsonb_agg(to_jsonb(ds)) as data_sources,
            jsonb_agg(
              json_build_object(
                'id', bc.id,
                'name', bc.name,
                'business_category_type', bc_dpg.business_category_type,
                'public_id', bc.public_id
              )
            ) as business_categories
       FROM ${postgresSchema}data_point_groups dpg
              LEFT OUTER JOIN ${postgresSchema}choices c
                  ON (
                    c.choosable_public_id = dpg.public_id
                    AND c.user_id = $2
                  )
              JOIN ${postgresSchema}data_point_groups_data_sources dpg_ds
                  ON dpg.id = dpg_ds.data_point_group_id
              JOIN ${postgresSchema}data_sources ds
                  ON ds.id = dpg_ds.data_source_id
              JOIN ${postgresSchema}business_categories_data_point_groups bc_dpg
                  ON dpg.id = bc_dpg.data_point_group_id
              JOIN ${postgresSchema}business_categories bc
                  ON bc.id = bc_dpg.business_category_id
      WHERE dpg.version_id = (
        SELECT versions.id
          FROM ${postgresSchema}versions
         WHERE versions.company_id = $1
         ORDER BY created_at DESC
         LIMIT 1
      )
        AND c.choosable_type_id = 'business_category' OR c.choosable_type_id is NULL
      GROUP BY (
        dpg.id,
        dpg.public_id,
        dpg.name,
        dpg.description,
        dpg.ccpa_pi_tag,
        dpg.external_id,
        dpg.buyers,
        dpg.shares,
        dpg.display_order,
        dpg.required_message,
        c.is_opted_in
      )
      ORDER BY dpg.public_id, dpg.display_order`,
    [companyId, userId],
  );

  return result.rows.map(dataPointGroup);
}

export async function getPublicIds(ids, query = defaultQuery) {
  const result = await query(
    `SELECT dpg.public_id
       FROM ${postgresSchema}data_point_groups dpg
      WHERE dpg.id IN ${transformTuplesToParamTokens([ids])}
      ORDER BY dpg.display_order`,
    ids,
  );

  return result.rows.map(row => row.public_id);
}
