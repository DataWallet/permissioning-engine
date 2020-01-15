import {query} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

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
