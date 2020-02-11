import {query as defaultQuery} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

const subscription = row => {
  if (!row) {
    return null;
  }

  return {
    id: row.id,
    companyId: row.company_id,
    status: row.status,
    stripeCustomerId: row.stripe_customer_id,
    stripeSubscriptionId: row.stripe_subscription_id,
  };
};

export async function create(
  {companyId, status, stripeCustomerId, stripeSubscriptionId},
  query = defaultQuery,
) {
  const result = await query(
    `INSERT INTO ${postgresSchema}subscriptions
     (company_id, status, stripe_customer_id, stripe_subscription_id)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [companyId, status, stripeCustomerId, stripeSubscriptionId],
  );

  return subscription(result.rows[0]);
}

export async function updateStatusByStripeSubscriptionId(
  {status, stripeSubscriptionId},
  query = defaultQuery,
) {
  const result = await query(
    `UPDATE ${postgresSchema}subscriptions
     SET status=$1
     WHERE stripe_subscription_id=$2
     RETURNING *`,
    [status, stripeSubscriptionId],
  );

  return subscription(result.rows[0]);
}
