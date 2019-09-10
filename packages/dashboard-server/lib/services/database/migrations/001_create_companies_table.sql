CREATE TABLE companies (
    id uuid PRIMARY KEY UNIQUE DEFAULT gen_random_uuid(),
    name text NOT NULL UNIQUE,
    settings jsonb DEFAULT '{}',
    personalization jsonb DEFAULT '{}',
    data_section_personalization jsonb DEFAULT '{}'
);
INSERT INTO companies (name) VALUES ('Datawallet');
