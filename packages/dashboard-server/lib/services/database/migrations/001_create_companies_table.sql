CREATE TABLE dashboard.companies (
    id uuid PRIMARY KEY UNIQUE DEFAULT gen_random_uuid(),
    name text NOT NULL UNIQUE,
    settings jsonb DEFAULT '{}',
    personalization jsonb DEFAULT '{}'
);
INSERT INTO dashboard.companies (name) VALUES ('Datawallet');
