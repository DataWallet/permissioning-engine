CREATE TABLE audit_log (
    id serial PRIMARY KEY UNIQUE,
    log jsonb
);