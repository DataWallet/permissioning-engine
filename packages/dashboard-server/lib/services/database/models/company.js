import {query} from '../query';

export const getAll = async () => {
  const {results} = await query('SELECT * FROM companies');
  return results;
};

export const getOne = async id => {
  // TODO: Return a company
  const {result} = await query(`SELECT * FROM companies WHERE id = $1`, [id]);
  return result;
};

/**
 *
 * @typedef {{
 * id: uuid
 * name: string
 * settings: {[x: string]: any}
 * personalization: {[x: string]: any}
 * }} Company
 */

/**
 *
 * @param {Company} param0
 */
const company = ({id, name, settings, personalization}) => {
  return {
    id,
    name,
    settings,
    personalization,
  };
};

export default company;
