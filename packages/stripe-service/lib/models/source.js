import {query as defaultQuery} from '@datawallet/common/node/postgres/query';
import camelizeKeys from '@datawallet/common/utils/camelize-keys';
import {postgresSchema as schema} from '../config';

const TABLE = `${schema}sources`;

function fromRow(row) {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    stripeCustomerId: row.stripe_customer_id,
    bankName: row.bank_name,
    currency: row.currency,
    last4: row.last_4,
    routingNumber: row.routing_number,
    status: row.status,
    paymentPending: row.payment_pending,
    createdAt: row.created_at,
    metadata: row.metadata,
  };
}

const fromStripe = s => ({
  ...camelizeKeys(s),
  createdAt: s.created ? new Date(s.created * 1000) : new Date(),
  stripeCustomerId: s.customer,
});

async function create(
  {
    id,
    stripeCustomerId,
    bankName,
    currency,
    last4,
    routingNumber,
    status,
    createdAt,
    metadata,
  },
  query = defaultQuery,
) {
  const result = await query(
    `INSERT INTO ${TABLE}
            (id, stripe_customer_id, bank_name, currency, last_4, routing_number, status, created_at, metadata)
     VALUES ($1, $2,                 $3,        $4,       $5,     $6,             $7,     $8,         $9)
     RETURNING *`,
    [
      id,
      stripeCustomerId,
      bankName,
      currency,
      last4,
      routingNumber,
      status,
      createdAt,
      metadata,
    ],
  );

  return fromRow(result.rows[0]);
}

async function updatePaymentPending(
  {id, paymentPending},
  query = defaultQuery,
) {
  const result = await query(
    `   UPDATE ${TABLE}
           SET payment_pending = $2
         WHERE id = $1
     RETURNING *`,
    [id, paymentPending],
  );

  return fromRow(result.rows[0]);
}

async function update(
  {
    id,
    stripeCustomerId,
    bankName,
    currency,
    last4,
    routingNumber,
    status,
    createdAt,
    metadata,
  },
  query = defaultQuery,
) {
  const result = await query(
    `   UPDATE ${TABLE}
           SET stripe_customer_id = $2,
               bank_name = $3,
               currency = $4,
               last_4 = $5,
               routingNumber = $6,
               status = $7,
               created_at = $8,
               metadata = $9
         WHERE id = $1
     RETURNING *`,
    [
      id,
      stripeCustomerId,
      bankName,
      currency,
      last4,
      routingNumber,
      status,
      createdAt,
      metadata,
    ],
  );

  return fromRow(result.rows[0]);
}

async function del({id, stripeCustomerId}, query = defaultQuery) {
  await query(
    `DELETE FROM ${TABLE} WHERE id = $1 AND stripe_customer_id = $2`,
    [id, stripeCustomerId],
  );
}

async function findByCompanyId({companyId}, query = defaultQuery) {
  const result = await query(
    `SELECT s.*
       FROM ${TABLE} s
              JOIN ${schema}companies c
                  ON c.stripe_customer_id = s.stripe_customer_id
      WHERE c.id = $1`,
    [companyId],
  );

  return result.rows.map(fromRow);
}

async function findByStripeCustomerId(
  {stripeCustomerId},
  query = defaultQuery,
) {
  const result = await query(
    `
    SELECT * FROM ${TABLE}
    WHERE stripe_customer_id = $1
    `,
    [stripeCustomerId],
  );

  return result.rows.map(fromRow);
}

const Source = {
  fromRow,
  fromStripe,
  create,
  update,
  findByCompanyId,
  findByStripeCustomerId,
  del,
  updatePaymentPending,
};

export default Source;
