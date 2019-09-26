CREATE TABLE data_display_orders (
  id serial PRIMARY KEY UNIQUE,
  company_id uuid NOT NULL REFERENCES companies(id),
  data_sources jsonb NOT NULL DEFAULT '[]',
  data_points_group jsonb NOT NULL DEFAULT '[]',
  use_case_categories jsonb NOT NULL DEFAULT '[]'
);
