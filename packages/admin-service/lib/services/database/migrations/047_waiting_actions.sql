CREATE TABLE ${schema}waiting_actions (
  correlation_id uuid NOT NULL,
  user_id uuid NOT NULL,
  company_id uuid NOT NULL REFERENCES ${schema}companies(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  action text,
  payload jsonb
);
