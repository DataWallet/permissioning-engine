import {query, withTransaction} from '@datawallet/common/node/postgres/query';
import {v4} from 'uuid';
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

  if (result.rows.length === 0) {
    const DEFAULTS_BUSINESS_CATEGORIES = [
      'Advertising/Marketing agencies',
      'Shipping & packaging',
      'Legal',
      'Health care',
      'Mobility',
      'Data analytics',
      'Insurance',
      'Financial Institutions',
      'Advertising networks',
      'Financial Institutions',
      'Internet service providers',
      'Government entities',
      'Operating systems and platforms',
      'Social networks',
      'Consumer data resellers',
    ];
    const rows = DEFAULTS_BUSINESS_CATEGORIES.map(title => [
      v4(),
      companyId,
      title,
    ]);
    await query(
      `
        INSERT INTO ${postgresSchema}business_categories
        (id, company_id, title)
        VALUES ${expand(rows)}
      `,
      flatten(rows),
    );
    return getAllByCompanyId(companyId);
  }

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
