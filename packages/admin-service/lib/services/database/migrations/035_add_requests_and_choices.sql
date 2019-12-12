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

CREATE INDEX customer_requests_user_id_idx ON ${schema}customer_requests (user_id);
CREATE INDEX customer_requests_company_id_idx ON ${schema}customer_requests (company_id);
CREATE INDEX customer_requests_created_at_idx ON ${schema}customer_requests (created_at);
CREATE INDEX customer_requests_updated_at_idx ON ${schema}customer_requests (updated_at);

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

CREATE INDEX customer_choices_user_id_idx ON ${schema}customer_choices (user_id);
CREATE INDEX customer_choices_company_id_idx ON ${schema}customer_choices (company_id);
CREATE INDEX customer_choices_created_at_idx ON ${schema}customer_choices (created_at);
CREATE INDEX customer_choices_updated_at_idx ON ${schema}customer_choices (updated_at);
CREATE INDEX customer_choices_use_case_id_idx ON ${schema}customer_choices (use_case_id);
