import {query as defaultQuery} from '@datawallet/common/node/postgres/query';
import {postgresSchema as schema} from '../config';

const TABLE = `${schema}companies`;

function fromRow(row) {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    stripeCustomerId: row.stripe_customer_id,
  };
}

async function create({id, stripeCustomerId}, query = defaultQuery) {
  const result = await query(
    `INSERT INTO ${TABLE}
            (id, stripe_customer_id)
     VALUES ($1, $2                )
     ON CONFLICT (id)
      DO UPDATE SET
        stripe_customer_id = $2
     RETURNING *`,
    [id, stripeCustomerId],
  );

  return fromRow(result.rows[0]);
}

async function findById(id, query = defaultQuery) {
  const result = await query(`SELECT * FROM ${TABLE} WHERE id = $1`, [id]);
  return fromRow(result.rows[0]);
}

async function findByStripeCustomerId(stripeCustomerId, query = defaultQuery) {
  const result = await query(
    `SELECT * FROM ${TABLE} WHERE stripe_customer_id = $1`,
    [stripeCustomerId],
  );
  return fromRow(result.rows[0]);
}

const Company = {fromRow, create, findById, findByStripeCustomerId};

export default Company;
