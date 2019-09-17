import {query} from '../services/database/query';

/**
 *
 * @typedef {{
 * id: string
 * name: string
 * settings: {[x: string]: any}
 * personalization: {[x: string]: any}
 * data_section_personalization: {[x: string]: any}
 * }} Company
 * @returns {Company}
 * */
const company = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    name: row.name,
    settings: row.settings,
    personalization: row.personalization,
    dataSectionPersonalization: row.data_section_personalization,
  };
};

export async function findById(id) {
  const result = await query(
    `
    SELECT * FROM companies WHERE id = $1
    LIMIT 1
  `,
    [id],
  );
  return company(result.rows[0]);
}

export async function findByUserId(userId) {
  const result = await query(
    `
    SELECT * FROM companies
    INNER JOIN users
    ON users.company_id = companies.id
    WHERE users.id = $1
    LIMIT 1
  `,
    [userId],
  );

  return company(result.rows[0]);
}

export async function updatePersonalization(companyId, json) {
  const result = await query(
    `
    UPDATE companies
    SET personalization = $2
    WHERE id = $1
    RETURNING *
  `,
    [companyId, json],
  );
  return company(result.rows[0]);
}
