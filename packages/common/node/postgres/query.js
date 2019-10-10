import {Pool} from 'pg';
import debugConfig from 'debug';
import postgres from './pg_config';

const debug = debugConfig(`services:database:query`);
export const pool = new Pool(postgres);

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

export async function withTransaction(callback) {
  const client = await pool.connect();
  try {
    await client.query(`BEGIN`);
    await callback();
    await client.query(`COMMIT`);
  } catch (e) {
    await client.query(`ROLLBACK`);
    throw e;
  } finally {
    client.release();
  }
}

export const forceClose = () => pool.end();
