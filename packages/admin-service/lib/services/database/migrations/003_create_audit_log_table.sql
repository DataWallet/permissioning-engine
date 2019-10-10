CREATE TABLE ${schema}audit_log (
    id serial PRIMARY KEY UNIQUE,
    log jsonb
);