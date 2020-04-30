import {query as defaultQuery} from '@datawallet/common/node/postgres/query';
import {transformTuplesToParamTokens} from '@datawallet/common/node/postgres/insert';

import {postgresSchema} from '../config';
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
    externalId: row.external_id,
    description: row.description,
    displayOrder: row.displayOrder,
    dataSources: (row.data_sources || []).map(dataSource),
    businessCategories: (row.business_categories || []).map(bc => {
      const model = businessCategory(bc);
      const usages = row.business_categories_data_point_groups
        .filter(Boolean)
        .filter(x => x.business_category_id === bc.id);
      return {
        ...model,
        usages: usages.map(x => x.business_category_type),
      };
    }),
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
        required_message
      ) VALUES (
        $1,
        $2,
        $3,
        $4,
        $5,
        $6,
        $7,
        $8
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

export async function getDataPointGroups({companyId}, query = defaultQuery) {
  const result = await query(
    `
      SELECT dpg.id,
            dpg.public_id,
            dpg.name,
            dpg.description,
            dpg.ccpa_pi_tag,
            dpg.external_id,
            dpg.display_order,
            dpg.required_message,
            jsonb_agg(DISTINCT to_jsonb(ds)) as data_sources,
            jsonb_agg(DISTINCT to_jsonb(bc)) as business_categories,
            jsonb_agg(DISTINCT to_jsonb(bc_dpg)) as business_categories_data_point_groups
      FROM ${postgresSchema}data_point_groups dpg
      LEFT JOIN ${postgresSchema}data_point_groups_data_sources dpg_ds
        ON dpg.id = dpg_ds.data_point_group_id
      LEFT JOIN ${postgresSchema}data_sources ds
        ON ds.id = dpg_ds.data_source_id
      LEFT JOIN ${postgresSchema}business_categories_data_point_groups bc_dpg
        ON dpg.id = bc_dpg.data_point_group_id
      LEFT JOIN ${postgresSchema}business_categories bc
        ON bc.id = bc_dpg.business_category_id
      WHERE dpg.version_id = (
        SELECT versions.id
          FROM ${postgresSchema}versions
         WHERE versions.company_id = $1
         ORDER BY created_at DESC
         LIMIT 1
      )
      GROUP BY (
        dpg.id,
        dpg.public_id,
        dpg.name,
        dpg.description,
        dpg.display_order
      )
      ORDER BY display_order
    `,
    [companyId],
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
