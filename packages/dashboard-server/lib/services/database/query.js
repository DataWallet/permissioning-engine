import {Pool} from 'pg';
import {postgres} from '../../config';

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
  } finally {
    client.release();
  }
}

export const forceClose = () => pool.end();
