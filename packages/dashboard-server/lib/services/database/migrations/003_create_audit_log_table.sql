CREATE TABLE dashboard.audit_log (
    id serial PRIMARY KEY UNIQUE,
    log jsonb
);