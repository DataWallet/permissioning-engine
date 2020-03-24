import {query as defaultQuery} from '@datawallet/common/node/postgres/query';
import camelizeKeys from '@datawallet/common/utils/camelize-keys';
import {postgresSchema as schema} from '../config';

const TABLE = `${schema}subscriptions`;

function fromRow(row) {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    stripeCustomerId: row.stripe_customer_id,
    planId: row.plan_id,
    status: row.status,
    trialEnd: row.trial_end,
    startDate: row.start_date,
    latestInvoiceId: row.latest_invoice_id,
    createdAt: row.created_at,
    metadata: row.metadata,
    cancelAtPeriodEnd: row.cancel_at_period_end,
    currentPeriodEnd: row.current_period_end,
    canceledAt: row.canceled_at,
  };
}

const fromStripe = s => ({
  ...camelizeKeys(s),
  createdAt: new Date(s.created * 1000),
  trialEnd: new Date(s.trial_end * 1000),
  startDate: new Date(s.start_date * 1000),
  currentPeriodEnd: new Date(s.current_period_end * 1000),
  canceledAt: s.canceled_at ? new Date(s.canceled_at * 1000) : null,
  stripeCustomerId: s.customer,
  latestInvoiceId: s.latest_invoice,
  planId: s.plan.id,
});

async function create(
  {
    id,
    stripeCustomerId,
    planId,
    status,
    trialEnd,
    startDate,
    latestInvoiceId,
    createdAt,
    metadata,
    currentPeriodEnd,
  },
  query = defaultQuery,
) {
  const result = await query(
    `INSERT INTO ${TABLE}
            (id, stripe_customer_id, plan_id, status, trial_end, start_date, latest_invoice_id, created_at, metadata, current_period_end)
     VALUES ($1, $2,                 $3,      $4,     $5,        $6,         $7,                $8,         $9,       $10)
     RETURNING *`,
    [
      id,
      stripeCustomerId,
      planId,
      status,
      trialEnd,
      startDate,
      latestInvoiceId,
      createdAt,
      metadata,
      currentPeriodEnd,
    ],
  );

  return fromRow(result.rows[0]);
}

async function update(
  {
    id,
    stripeCustomerId,
    planId,
    status,
    trialEnd,
    startDate,
    latestInvoiceId,
    createdAt,
    metadata,
    cancelAtPeriodEnd,
    currentPeriodEnd,
    canceledAt,
  },
  query = defaultQuery,
) {
  const result = await query(
    `   UPDATE ${TABLE}
           SET stripe_customer_id = $2,
               plan_id = $3,
               status = $4,
               trial_end = $5,
               start_date = $6,
               latest_invoice_id = $7,
               created_at = $8,
               metadata = $9,
               cancel_at_period_end = $10,
               current_period_end = $11,
               canceled_at = $12
         WHERE id = $1
     RETURNING *`,
    [
      id,
      stripeCustomerId,
      planId,
      status,
      trialEnd,
      startDate,
      latestInvoiceId,
      createdAt,
      metadata,
      cancelAtPeriodEnd,
      currentPeriodEnd,
      canceledAt,
    ],
  );

  return fromRow(result.rows[0]);
}

async function del({id}, query = defaultQuery) {
  await query(`DELETE FROM ${TABLE} WHERE id = $1`, [id]);
}

async function findByCompanyId({companyId}, query = defaultQuery) {
  const result = await query(
    `SELECT s.*
       FROM ${TABLE} s
              JOIN ${schema}stripe_customers sc
                  ON sc.id = s.stripe_customer_id
              JOIN ${schema}companies c
                  ON c.stripe_customer_id = sc.id
      WHERE c.id = $1
        AND s.status != 'canceled'
      ORDER BY s.current_period_end ASC`,
    [companyId],
  );
  console.log(result.rows);

  return fromRow(result.rows[0]);
}

async function findByStripeCustomerId(
  {stripeCustomerId},
  query = defaultQuery,
) {
  const result = await query(
    `SELECT *
       FROM ${TABLE} s
      WHERE s.stripe_customer_id = $1
        AND s.status != 'canceled'
      ORDER BY s.current_period_end ASC`,
    [stripeCustomerId],
  );

  return fromRow(result.rows[0]);
}

async function findById(id, query = defaultQuery) {
  const result = await query(
    `SELECT *
       FROM ${TABLE} s
      WHERE s.id = $1
        AND s.status != 'canceled'
      ORDER BY s.current_period_end ASC`,
    [id],
  );

  return fromRow(result.rows[0]);
}
const Subscription = {
  fromRow,
  fromStripe,
  create,
  update,
  del,
  findByCompanyId,
  findByStripeCustomerId,
  findById,
};

export default Subscription;
