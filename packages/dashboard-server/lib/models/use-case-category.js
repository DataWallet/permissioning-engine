import {query} from '../services/database/query';

/**
 *
 * @typedef {{
 * id: serial
 * title: string
 * description: string
 * useCasesDisplayOrder:  [x: string]
 * }} Category
 *
 * @returns {Category}
 */
const category = row => {
  if (!row) {
    return null;
  }

  return {
    id: String(row.id),
    title: row.title,
    description: row.description,
    useCasesDisplayOrder: row.use_cases_display_order,
  };
};

export async function getAll() {
  const result = await query('SELECT * FROM use_case_categories');
  return result.rows.map(category);
}

export async function create({title, description}) {
  const result = await query(
    `INSERT INTO use_case_categories (title, description)
                             VALUES ($1, $2)
                             RETURNING *`,
    [title, description],
  );
  return category(result.rows[0]);
}

export async function edit({id, title, description}) {
  const result = await query(
    `UPDATE use_case_categories
              SET title=$1, description=$2
              WHERE id=$3
              RETURNING *`,
    [title, description, id],
  );
  return category(result.rows[0]);
}

export async function editUseCasesDisplayOrder({id, useCasesDisplayOrder}) {
  const result = await query(
    `UPDATE use_case_categories
              SET use_cases_display_order=$2
              WHERE id=$1
              RETURNING *`,
    [id, useCasesDisplayOrder],
  );
  return category(result.rows[0]);
}

export async function deleteCategory({id}) {
  await query(
    `
      DELETE
      FROM use_case_categories
      WHERE id=$1
    `,
    [id],
  );
  return {id};
}
