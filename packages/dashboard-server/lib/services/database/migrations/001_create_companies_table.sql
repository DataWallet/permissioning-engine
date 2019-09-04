CREATE TABLE companies (
    id uuid PRIMARY KEY,
    name text NOT NULL UNIQUE,
    settings jsonb,
    personalization jsonb
);