import {getClient} from '../../../bin/bootstrap/index';
import {postgres} from '../../../config';

export const getAll = async () => {
  const client = await getClient();
  const {results} = await client.query('SELECT id, name FROM companies');
  return results;
};

export const getOne = async id => {
  // TODO: Return a company
  const client = await getClient(postgres);
  const {result} = await client.query(
    `SELECT id, name FROM companies WHERE id = $1`,
    [id],
  );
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
