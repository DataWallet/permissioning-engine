CREATE TABLE ${schema}clusters (
    company_id uuid PRIMARY KEY,
    cosmos_rest_url text NOT NULL UNIQUE
);
INSERT INTO ${schema}clusters("company_id","cosmos_rest_url") VALUES ('00000000-0000-0000-0000-000000000000', 'http://localhost:1317');