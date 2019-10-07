import {Pool} from 'pg';
import debugConfig from 'debug';
import postgres from './pg_config';

const debug = debugConfig(`services:database:query`);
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

/**
 *
 * @param {object} options the stuff to insert into the db
 * @param {string} options.schema the schema to insert into
 * @param {string} options.table the table to insert into
 * @param {{[x: string]: any}} options.data a key value pair object of data items to insert
 */
export async function insert({schema, table, data}) {
  const keys = Object.keys(data);
  return query(
    `INSERT INTO ${schema}${table}
      (${keys.map(k => `${k}, `)})
      VALUES (
        ${Array.from({length: keys.length}).map(i => `$${i + 1}`)}
      )
    `,
    keys.map(k => data[k]),
  );
}

export const forceClose = () => pool.end();
