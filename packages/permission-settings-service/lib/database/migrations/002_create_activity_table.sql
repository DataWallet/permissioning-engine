CREATE TABLE ${schema}activity (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  date date NOT NULL,
  payload jsonb,
  tx_details jsonb
);