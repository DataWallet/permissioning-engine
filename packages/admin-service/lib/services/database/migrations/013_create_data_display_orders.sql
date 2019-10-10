CREATE TABLE ${schema}data_display_orders (
  id serial PRIMARY KEY UNIQUE,
  company_id uuid NOT NULL REFERENCES ${schema}companies(id) UNIQUE,
  data_sources integer[] NOT NULL DEFAULT '{}',
  data_points_group integer[] NOT NULL DEFAULT '{}',
  use_case_categories integer[] NOT NULL DEFAULT '{}',
  use_cases integer[] NOT NULL DEFAULT '{}'
);
