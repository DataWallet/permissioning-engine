import {query as defaultQuery} from '@datawallet/common/node/postgres/query';

import {postgresSchema} from '../../../config';

const dataPointGroup = row => {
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
  const result = await query(
    `INSERT INTO ${postgresSchema}data_point_groups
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
