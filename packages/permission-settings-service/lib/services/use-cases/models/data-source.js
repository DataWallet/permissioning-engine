import {query as defaultQuery} from '@datawallet/common/node/postgres/query';

import {postgresSchema} from '../../../config';

export const dataSource = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    publicId: row.public_id,
    versionId: row.version_id,
    name: row.name,
    description: row.description,
    displayOrder: row.displayOrder,
  };
};

export async function create(
  {publicId, versionId, name, description, displayOrder},
  query = defaultQuery,
) {
  console.log({publicId, versionId, name, description, displayOrder});
  const result = await query(
    `INSERT INTO ${postgresSchema}data_sources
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

  return dataSource(result.rows[0]);
}

export async function addToDataPointGroup(
  {dataPointGroupId, dataSourceId},
  query = defaultQuery,
) {
  await query(
    `INSERT INTO ${postgresSchema}data_point_groups_data_sources
       (
         data_point_group_id,
         data_source_id
       ) VALUES (
         $1,
         $2
       )`,
    [dataPointGroupId, dataSourceId],
  );
}
