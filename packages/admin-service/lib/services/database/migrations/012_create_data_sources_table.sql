CREATE TABLE ${schema}data_sources (
  id serial PRIMARY KEY UNIQUE,
  name text NOT NULL,
  description text NOT NULL
);
