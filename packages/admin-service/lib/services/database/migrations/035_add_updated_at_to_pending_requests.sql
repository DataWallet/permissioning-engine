ALTER TABLE ${schema}pending_requests ADD COLUMN correlation_id uuid;

ALTER TABLE ${schema}pending_requests RENAME COLUMN date TO created_at;
ALTER TABLE ${schema}pending_requests ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE;

ALTER TABLE ${schema}pending_requests ADD COLUMN service_name text;

ALTER TABLE ${schema}pending_requests ADD COLUMN status text;
ALTER TABLE ${schema}pending_requests ADD COLUMN error text;

ALTER TABLE ${schema}pending_requests ADD COLUMN use_case_id uuid;
ALTER TABLE ${schema}pending_requests ADD COLUMN opt_in boolean;
ALTER TABLE ${schema}pending_requests ADD COLUMN action text;
ALTER TABLE ${schema}pending_requests ADD COLUMN data_point_group_ids uuid[];
ALTER TABLE ${schema}pending_requests ADD COLUMN lookup_data jsonb;
