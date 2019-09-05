import {Pool} from 'pg';
import debugConfig from 'debug';
import {postgres} from '../../config';

const debug = debugConfig('dashboard-server:services:database:query');
const pool = new Pool(postgres);

/**
 *
 * @param {string} queryString
 * @param {any[]?} values
 */
export async function query(queryString, values = []) {
  const client = await pool.connect();
  try {
    const res = await client.query(queryString, values);
    return res;
  } catch (e) {
    debug(queryString, values);
    throw e;
  } finally {
    client.release();
  }
}

export const forceClose = () => pool.end();
