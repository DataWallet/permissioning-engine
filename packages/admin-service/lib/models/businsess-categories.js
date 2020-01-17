import {query, withTransaction} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';
import {expand, flatten} from '../utils/helpers';

/**
 *
 * @typedef {{
 * id: string
 * title: string
 * description: string
 * }} BusinessCategories
 *
 * @returns {BusinessCategories}
 */
export const businessCategory = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    title: row.title,
    description: row.description,
  };
};

export async function getAllByCompanyId(companyId) {
  const result = await query(
    `
    SELECT * FROM ${postgresSchema}business_categories WHERE company_id=$1
    `,
    [companyId],
  );
  return result.rows.map(businessCategory);
}

export async function createCategory({categories, companyId}) {
  return withTransaction(async transactionQuery => {
    const categoriesRows = categories.map(({id, title, description}) => [
      id,
      title,
      description,
      companyId,
    ]);
    await transactionQuery(
      `
        INSERT INTO ${postgresSchema}business_categories
        (id, title, description, company_id)
        VALUES ${expand(categoriesRows)}
       `,
      flatten(categoriesRows),
    );
  });
}
