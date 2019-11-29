import {query} from '@datawallet/common/node/postgres/query';

import {postgresSchema} from '../../../config';

const dataPointGroup = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    name: row.name,
    description: row.description,
  };
};

export async function create({id, companyId, name, description, useCaseIds}) {
  const result = await query(
    `INSERT INTO ${postgresSchema}use_case_categories
      (
        id,
        company_id,
        name,
        description,
        use_case_ids
      ) VALUES (
        $1,
        $2,
        $3,
        $4,
        $5
      ) RETURNING *`,
    [id, companyId, name, description, useCaseIds],
  );

  return dataPointGroup(result.rows[0]);
}

export async function getAll(companyId) {
  const result = await query(
    `SELECT dpg.id,
            dpg.name,
            dpg.description,
            dpg.display_order
       FROM ${postgresSchema}data_point_groups dpg
      WHERE dpg.version_id = (
        SELECT versions.id
          FROM ${postgresSchema}versions
         WHERE versions.company_id = $1
         ORDER BY created_at DESC
         LIMIT 1
      )
      ORDER BY display_order;`,
    [companyId],
  );
  return result.rows.map(dataPointGroup);
}
