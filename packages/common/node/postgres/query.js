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

/**
 * @template T
 * @param {(transactionQuery: typeof query) => T} callback
 * @return {Promise<T>} return value of callback
 */
export async function withTransaction(callback) {
  const client = await pool.connect();
  try {
    await client.query(`BEGIN`);
    const returnValue = await callback(client.query.bind(client));
    await client.query(`COMMIT`);
    return returnValue;
  } catch (e) {
    await client.query(`ROLLBACK`);
    throw e;
  } finally {
    client.release();
  }
}

export const forceClose = () => pool.end();
