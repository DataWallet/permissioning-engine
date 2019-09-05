import {query} from '../query';

/**
 *
 * @typedef {{
 * id: uuid
 * name: string
 * settings: {[x: string]: any}
 * personalization: {[x: string]: any}
 * }} Company
 * @returns {Company}
 * */
const company = row => {
  return {
    id: row.id,
    name: row.name,
    settings: row.settings,
    personalization: row.personalization,
  };
};

export const getAll = async () => {
  const result = await query('SELECT * FROM companies');
  return result.rows.map(company);
};

export const getAllByCompany = async id => {
  const result = await query(`SELECT * FROM companies WHERE id = $1`, [id]);
  return company(result.rows[0]);
};
