ALTER TABLE ${schema}pending_requests ADD COLUMN service_name text NOT NULL;
ALTER TABLE ${schema}pending_requests ADD COLUMN correlation_id uuid NOT NULL;