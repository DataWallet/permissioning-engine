import {query as defaultQuery} from '@datawallet/common/node/postgres/query';
import {transformTuplesToParamTokens} from '@datawallet/common/node/postgres/insert';

import {postgresSchema} from '../../../config';
import {dataSource} from './data-source';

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

export async function getDataPointGroups({companyId}, query = defaultQuery) {
  const result = await query(
    `
      SELECT dpg.id,
            dpg.public_id,
            dpg.name,
            dpg.description,
            dpg.ccpa_pi_tag,
            dpg.external_id,
            dpg.buyers,
            dpg.shares,
            dpg.display_order,
            dpg.required_message,
            jsonb_agg(to_jsonb(ds)) as data_sources
      FROM ${postgresSchema}data_point_groups dpg
      JOIN ${postgresSchema}data_point_groups_data_sources dpg_ds
        ON dpg.id = dpg_ds.data_point_group_id
      JOIN ${postgresSchema}data_sources ds
        ON ds.id = dpg_ds.data_source_id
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
