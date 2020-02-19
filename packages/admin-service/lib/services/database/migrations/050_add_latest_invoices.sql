ALTER TABLE ${schema}subscriptions
  ALTER COLUMN stripe_customer_id TYPE VARCHAR(64),
  ALTER COLUMN stripe_subscription_id TYPE VARCHAR(64),
  ADD COLUMN latest_invoice VARCHAR(64);
