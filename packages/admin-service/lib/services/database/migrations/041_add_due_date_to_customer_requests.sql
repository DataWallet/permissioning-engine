ALTER TABLE ${schema}customer_requests
  ADD COLUMN due_date TIMESTAMP WITH TIME ZONE;

UPDATE ${schema}customer_requests
  SET due_date = created_at + interval '45 days';

