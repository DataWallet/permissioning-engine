CREATE TABLE ${schema}internal_errors (
    correlation_id uuid,
    logs jsonb[],
    error_message text,
    error_stack text,
    original_message jsonb
);
