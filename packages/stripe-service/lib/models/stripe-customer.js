import {query as defaultQuery} from '@datawallet/common/node/postgres/query';
import camelizeKeys from '@datawallet/common/utils/camelize-keys';
import {postgresSchema as schema} from '../config';

const TABLE = `${schema}stripe_customers`;

function fromRow(row) {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    createdAt: row.created_at,
    metadata: row.metadata,
  };
}

const fromStripe = s => ({
  ...camelizeKeys(s),
  createdAt: new Date(s.created * 1000),
});

async function create({id, createdAt, metadata}, query = defaultQuery) {
  const result = await query(
    `INSERT INTO ${TABLE}
            (id, created_at, metadata)
     VALUES ($1, $2,         $3      )
     ON CONFLICT (id)
      DO UPDATE SET
        created_at = $2,
        metadata = $3
     RETURNING *`,
    [id, createdAt, metadata],
  );

  return fromRow(result.rows[0]);
}

async function update({id, createdAt, metadata}, query = defaultQuery) {
  const result = await query(
    `   UPDATE ${TABLE}
           SET created_at = $2,
               metadata = $3
         WHERE id = $1
     RETURNING *`,
    [id, createdAt, metadata],
  );

  return fromRow(result.rows[0]);
}

async function del({id}, query = defaultQuery) {
  await query(`DELETE FROM ${TABLE} WHERE id = $1`, [id]);
}

const StripeCustomer = {fromRow, fromStripe, create, update, del};

export default StripeCustomer;
