ALTER TABLE ${schema}companies
  ADD COLUMN trial_ends TIMESTAMP WITH TIME ZONE;

UPDATE ${schema}companies
  SET trial_ends = created_at + interval '7 days';

