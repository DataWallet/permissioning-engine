import {query, withTransaction} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * id: string
 * title: string
 * name: string
 * description: string
 * useCasesDisplayOrder: string[]
 * }} Category
 *
 * @returns {Category}
 */
const category = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    title: row.title,
    name: row.title,
    description: row.description,
    useCasesDisplayOrder: row.use_cases_display_order,
  };
};

export async function getAll({companyId}) {
  const result = await query(
    `SELECT * FROM ${postgresSchema}use_case_categories WHERE company_id=$1`,
    [companyId],
  );
  return result.rows.map(category);
}

export async function create({title, description, companyId}) {
  return withTransaction(async transactionQuery => {
    const result = await transactionQuery(
      `
      INSERT INTO ${postgresSchema}use_case_categories (title, description, company_id)
      VALUES ($1, $2, $3)
      RETURNING *
      `,
      [title, description, companyId],
    );

    const cat = category(result.rows[0]);
    await transactionQuery(
      `
      UPDATE ${postgresSchema}data_display_orders
      SET use_case_categories = array_append(use_case_categories, $2)
      WHERE company_id = $1
      `,
      [companyId, cat.id],
    );
    return cat;
  });
}

export async function edit({id, title, description}) {
  const result = await query(
    `UPDATE ${postgresSchema}use_case_categories
              SET title=$1, description=$2
              WHERE id=$3
              RETURNING *`,
    [title, description, id],
  );
  return category(result.rows[0]);
}

export async function editUseCasesDisplayOrder({id, useCasesDisplayOrder}) {
  const result = await query(
    `UPDATE ${postgresSchema}use_case_categories
              SET use_cases_display_order=$2
              WHERE id=$1
              RETURNING *`,
    [id, useCasesDisplayOrder],
  );
  return category(result.rows[0]);
}

/**
 *
 * @param {{id: string}} param0
 */
export async function deleteCategory({id}) {
  await query(
    `
      DELETE
      FROM ${postgresSchema}use_case_categories
      WHERE id=$1
    `,
    [id],
  );
  return {id};
}
