CREATE TABLE ${schema}users (
    id text PRIMARY KEY,
    date date NOT NULL,
    status text NOT NULL,
    emails text[],
    phones text[],
    addresses text[]
);