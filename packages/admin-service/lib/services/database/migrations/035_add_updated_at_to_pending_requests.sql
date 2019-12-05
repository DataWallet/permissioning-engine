
ALTER TABLE ${schema}pending_requests RENAME COLUMN date TO created_at;
ALTER TABLE ${schema}pending_requests ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE;
ALTER TABLE ${schema}pending_requests ADD COLUMN status text;


