CREATE TABLE ${schema}companies (
    id uuid PRIMARY KEY UNIQUE DEFAULT gen_random_uuid(),
    name text NOT NULL UNIQUE,
    settings jsonb DEFAULT '{}',
    personalization jsonb DEFAULT '{}'
);
INSERT INTO ${schema}companies (name) VALUES ('Datawallet');
