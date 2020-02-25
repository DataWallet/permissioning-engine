CREATE TYPE ${schema}source_status AS ENUM (
  'canceled',
  'chargeable',
  'consumed',
  'failed',
  'pending',
  'verified'
);

CREATE TABLE ${schema}sources (
  id VARCHAR(256) PRIMARY KEY,

  stripe_customer_id VARCHAR(256) NOT NULL,

  bank_name TEXT,
  currency TEXT,
  last_4 VARCHAR(4),
  routing_number TEXT,
  status ${schema}source_status NOT NULL,

  payment_pending BOOLEAN DEFAULT FALSE,

  created_at TIMESTAMP WITH TIME ZONE NOT NULL,

  metadata JSONB
);
