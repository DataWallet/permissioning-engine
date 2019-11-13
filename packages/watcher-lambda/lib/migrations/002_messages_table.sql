CREATE TABLE ${schema}messages (
    id serial,
    body jsonb,
    correlation_id uuid
);
