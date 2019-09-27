import {query} from '../services/database/query';

/**
 *
 * @typedef {{
 * id: string
 * name: string
 * settings: {[x: string]: any}
 * personalization: {[x: string]: any}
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
  };
};

export async function findById(id) {
  const result = await query(
    `
    SELECT * FROM dashboard.companies WHERE id = $1
    LIMIT 1
  `,
    [id],
  );
  return company(result.rows[0]);
}

export async function findByUserId(userId) {
  const result = await query(
    `
    SELECT c.* FROM dashboard.companies c
    INNER JOIN dashboard.users u
    ON u.company_id = c.id
    WHERE u.id = $1
    LIMIT 1
  `,
    [userId],
  );

  return company(result.rows[0]);
}

export async function updatePersonalization(companyId, json) {
  const result = await query(
    `
    UPDATE dashboard.companies
    SET personalization = $2
    WHERE id = $1
    RETURNING *
  `,
    [companyId, json],
  );
  return company(result.rows[0]);
}
