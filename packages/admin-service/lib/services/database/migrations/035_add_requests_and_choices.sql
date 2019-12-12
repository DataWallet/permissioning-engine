CREATE TABLE ${schema}customer_requests (
  correlation_id uuid PRIMARY KEY,
  user_id uuid NOT NULL,
  company_id uuid NOT NULL REFERENCES ${schema}companies(id),
  created_at TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE,
  action text,
  status text,
  data_point_group_ids uuid[],
  lookup_data jsonb,
  error text,
  metadata jsonb
);

CREATE TABLE ${schema}customer_choices (
  correlation_id uuid PRIMARY KEY,
  user_id uuid NOT NULL,
  company_id uuid NOT NULL REFERENCES ${schema}companies(id),
  created_at TIMESTAMP WITH TIME ZONE,
  updated_at TIMESTAMP WITH TIME ZONE,
  use_case_id uuid,
  opt_in boolean,
  error text,
  metadata jsonb
);
