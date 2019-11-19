CREATE TABLE ${schema}clusters (
    company_id uuid PRIMARY KEY,
    cosmos_rest_url text NOT NULL UNIQUE
);