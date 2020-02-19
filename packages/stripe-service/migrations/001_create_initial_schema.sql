CREATE TABLE ${schema}stripe_customers (
  id VARCHAR(256) PRIMARY KEY,

  created_at TIMESTAMP WITH TIME ZONE NOT NULL,

  metadata JSONB
);

CREATE TABLE ${schema}companies (
  id uuid PRIMARY KEY,

  stripe_customer_id VARCHAR(256)
  REFERENCES ${schema}stripe_customers(id)
  ON DELETE CASCADE
);

CREATE INDEX ON ${schema}companies(stripe_customer_id);

CREATE TABLE ${schema}plans (
  id VARCHAR(256) PRIMARY KEY,
  amount INT NOT NULL,
  amount_decimal VARCHAR(256) NOT NULL,
  interval VARCHAR(32) NOT NULL,
  interval_count INT NOT NULL,
  nickname TEXT NOT NULL,

  created_at TIMESTAMP WITH TIME ZONE NOT NULL,

  metadata JSONB
);

CREATE TYPE ${schema}subscription_status AS ENUM (
  'incomplete',
  'incomplete_expired',
  'trialing',
  'active',
  'past_due',
  'canceled',
  'unpaid'
);

CREATE TABLE ${schema}subscriptions (
  id VARCHAR(256) PRIMARY KEY,

  stripe_customer_id VARCHAR(256)
  NOT NULL
  REFERENCES ${schema}stripe_customers(id)
  ON DELETE CASCADE,

  plan_id VARCHAR(256)
  NOT NULL
  REFERENCES ${schema}plans(id)
  ON DELETE RESTRICT,

  status ${schema}subscription_status NOT NULL,
  trial_end TIMESTAMP WITH TIME ZONE NOT NULL,
  start_date TIMESTAMP WITH TIME ZONE NOT NULL,
  latest_invoice_id VARCHAR(256),

  created_at TIMESTAMP WITH TIME ZONE NOT NULL,

  metadata JSONB
);

CREATE INDEX ON ${schema}subscriptions(stripe_customer_id);

CREATE TYPE ${schema}payment_method_type AS ENUM (
  'card',
  'ideal',
  'sepa_debit'
);

CREATE TABLE ${schema}payment_methods (
  id VARCHAR(256) PRIMARY KEY,

  stripe_customer_id VARCHAR(256)
  NOT NULL
  REFERENCES ${schema}stripe_customers(id)
  ON DELETE CASCADE,

  billing_details JSONB,
  type ${schema}payment_method_type NOT NULL,

  card JSONB,
  ideal JSONB,
  sepa_debit JSONB,

  created_at TIMESTAMP WITH TIME ZONE NOT NULL,

  metadata JSONB
);

CREATE INDEX ON ${schema}payment_methods(stripe_customer_id);
