import {query as defaultQuery} from '@datawallet/common/node/postgres/query';

import {postgresSchema} from '../../../config';
import {useCase} from './use-case';

const category = row => {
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
    useCases: (row.use_cases || []).map(useCase),
  };
};

export async function create(
  {publicId, versionId, name, description, displayOrder},
  query = defaultQuery,
) {
  const result = await query(
    `INSERT INTO ${postgresSchema}use_case_categories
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

  return category(result.rows[0]);
}

export async function getAll(companyId, query = defaultQuery) {
  const result = await query(
    `SELECT ucc.id,
            ucc.name,
            ucc.description,
            ucc.display_order,
            jsonb_agg(to_jsonb(uc)) as use_cases
      FROM ${postgresSchema}use_case_categories ucc
      JOIN ${postgresSchema}use_cases uc
        ON ucc.id = uc.category_id
      WHERE ucc.version_id = (
        SELECT versions.id
          FROM ${postgresSchema}versions
          WHERE versions.company_id = $1
          ORDER BY created_at DESC
          LIMIT 1
      )
      GROUP BY (
        ucc.id,
        ucc.name,
        ucc.description,
        ucc.display_order
      )
      ORDER BY display_order;`,
    [companyId],
  );
  return result.rows.map(category);
}

export async function getOne(categoryId, query = defaultQuery) {
  const result = await query(
    `SELECT ucc.id,
            ucc.name,
            ucc.description,
            ucc.display_order,
            jsonb_agg(uc.*) as use_cases
      FROM ${postgresSchema}use_case_categories ucc
      JOIN ${postgresSchema}use_cases uc
        ON ucc.id = uc.category_id
      WHERE ucc.id = $1
      GROUP BY (
        ucc.id,
        ucc.name,
        ucc.description,
        ucc.display_order
      )
      ORDER BY display_order;`,
    [categoryId],
  );
  return category(result.rows[0]);
}

export async function update(
  id,
  {name, description, useCaseIds},
  query = defaultQuery,
) {
  return query(
    `UPDATE ${postgresSchema}categories
      SET
        name = $1,
        description = $2,
        useCaseIds = $3
      WHERE id = $4`,
    [name, description, useCaseIds, id],
  );
}

export async function deleteAll(companyId, query = defaultQuery) {
  return query(
    `DELETE FROM ${postgresSchema}categories
      WHERE company_id = $1`,
    [companyId],
  );
}
