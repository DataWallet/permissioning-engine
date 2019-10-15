CREATE TABLE ${schema}pending_requests (
  external_id text PRIMARY KEY,
  request_id uuid UNIQUE NOT NULL,
  company_id uuid NOT NULL,
  user_id uuid NOT NULL,
  metadata jsonb,
  date date
);
