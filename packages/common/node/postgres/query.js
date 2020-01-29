import {Pool} from 'pg';
import debugConfig from 'debug';
import postgres from './pg_config';

const debug = debugConfig(`services:database:query`);
export const pool = new Pool(postgres);

const DB_DEBUG_QUERIES = process.env.DB_DEBUG_QUERIES || 3;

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
  const queries = [];
  try {
    await client.query(`BEGIN`);
    const returnValue = await callback(async (...args) => {
      // keep a record of the last n queries so we can log them in case of an
      // error
      if (queries.length === DB_DEBUG_QUERIES) {
        queries.shift();
      }
      queries.push(args);
      return client.query(...args);
    });
    await client.query(`COMMIT`);
    return returnValue;
  } catch (e) {
    debug(JSON.stringify(queries, null, 2));
    await client.query(`ROLLBACK`);
    throw e;
  } finally {
    client.release();
  }
}

export const forceClose = () => pool.end();
