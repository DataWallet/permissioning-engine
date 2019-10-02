CREATE TABLE draft (
  id serial PRIMARY KEY UNIQUE,
  company_id uuid NOT NULL REFERENCES companies(id),
  created_at TIMESTAMP,
  name text NOT NULL,
  current BOOLEAN NOT NULL DEFAULT false,
  draft_json jsonb NOT NULL DEFAULT '[]'
);

