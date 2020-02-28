import {query as defaultQuery} from '@datawallet/common/node/postgres/query';
import camelizeKeys from '@datawallet/common/utils/camelize-keys';
import {postgresSchema as schema} from '../config';

const TABLE = `${schema}payment_methods`;

function fromRow(row) {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    stripeCustomerId: row.stripe_customer_id,
    billingDetails: row.billing_details,
    type: row.type,
    card: row.card,
    ideal: row.ideal,
    sepaDebit: row.sepa_debit,
    createdAt: row.created_at,
    metadata: row.metadata,
  };
}

const fromStripe = s => ({
  ...camelizeKeys(s),
  createdAt: new Date(s.created * 1000),
  stripeCustomerId: s.customer,
});

async function create(
  {
    id,
    stripeCustomerId,
    billingDetails,
    type,
    card,
    ideal,
    sepaDebit,
    createdAt,
    metadata,
  },
  query = defaultQuery,
) {
  const result = await query(
    `INSERT INTO ${TABLE}
            (id, stripe_customer_id, billing_details, type, card, ideal, sepa_debit, created_at, metadata)
     VALUES ($1, $2,                 $3,              $4,   $5,   $6,    $7,         $8,         $9)
     RETURNING *`,
    [
      id,
      stripeCustomerId,
      billingDetails,
      type,
      card,
      ideal,
      sepaDebit,
      createdAt,
      metadata,
    ],
  );

  return fromRow(result.rows[0]);
}

async function findByStripeCustomerId(
  {stripeCustomerId},
  query = defaultQuery,
) {
  const result = await query(
    `SELECT * FROM ${TABLE} WHERE stripe_customer_id = $1`,
    [stripeCustomerId],
  );
  return result.rows.map(fromRow);
}

async function del({id}, query = defaultQuery) {
  await query(
    `
    DELETE FROM ${TABLE}
    WHERE id = $1
    RETURNING *
  `,
    [id],
  );
}

const PaymentMethod = {
  fromRow,
  fromStripe,
  create,
  findByStripeCustomerId,
  del,
};

export default PaymentMethod;
