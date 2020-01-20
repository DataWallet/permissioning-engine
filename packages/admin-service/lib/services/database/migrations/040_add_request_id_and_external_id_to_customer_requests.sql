ALTER TABLE ${schema}customer_requests
    ADD COLUMN request_id UUID,
    ADD COLUMN external_id TEXT;