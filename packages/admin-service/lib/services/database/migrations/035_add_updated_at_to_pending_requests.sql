ALTER TABLE ${schema}pending_requests RENAME COLUMN date TO created_at;
ALTER TABLE ${schema}pending_requests ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE;
ALTER TABLE ${schema}pending_requests ADD COLUMN status text;

CREATE TYPE request_type AS ENUM ('permission_change', 'data_request');
ALTER TABLE ${schema}pending_requests ADD COLUMN action request_type;
ALTER TABLE ${schema}pending_requests ADD COLUMN error text;
ALTER TABLE ${schema}pending_requests ADD COLUMN tx_hash char(64);

ALTER TABLE ${schema}pending_requests ADD COLUMN use_case_id uuid;
ALTER TABLE ${schema}pending_requests ADD COLUMN data_point_group_ids uuid[];
ALTER TABLE ${schema}pending_requests ADD COLUMN lookup_data jsonb;
