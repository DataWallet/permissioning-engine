CREATE TABLE ${schema}internal_errors (
    correlation_id uuid primary key,
    logs jsonb[],
    error text
);
