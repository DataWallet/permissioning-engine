import {query} from '../query';

export const getAll = async () => {
  const {results} = await query('SELECT id, name FROM companies');
  return results;
};

export const getOne = async id => {
  // TODO: Return a company
  const {result} = await query(`SELECT id, name FROM companies WHERE id = $1`, [
    id,
  ]);
  return result;
};

/**
 *
 * @typedef {{
 * id?: number
 * name?: string
 * }} Company
 */

/**
 *
 * @param {Company} param0
 */
const company = ({id, name}) => {
  return {
    id,
    name,
  };
};

export default company;
