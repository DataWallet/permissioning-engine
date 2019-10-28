import {query} from '@datawallet/common/node/postgres/query';

import {postgresSchema} from '../../../config';

/**
 * @param {*} row
 * @typedef {{
 *  id: string
 *  companyId: string
 *  name: string
 *  description: string
 *  useCaseIds: string[]
 * }}
 */
const category = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    name: row.name,
    description: row.description,
    companyId: row.company_id,
    useCaseIds: row.use_case_ids,
  };
};

export async function create({id, companyId, name, description, useCaseIds}) {
  const result = await query(
    `INSERT INTO ${postgresSchema}categories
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

  return category(result.rows[0]);
}

export async function getAll(companyId) {
  const result = await query(
    `SELECT * FROM ${postgresSchema}categories WHERE company_id = $1`,
    [companyId],
  );
  return result.rows.map(category);
}

export async function getOne(id) {
  const result = await query(
    `SELECT * FROM ${postgresSchema}categories
      WHERE id = $1`,
    [id],
  );
  return category(result.rows[0]);
}
export async function update(id, {name, description, useCaseIds}) {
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

export async function deleteAll(companyId) {
  return query(
    `DELETE FROM ${postgresSchema}categories
      WHERE company_id = $1`,
    [companyId],
  );
}
