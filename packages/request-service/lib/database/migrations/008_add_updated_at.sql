ALTER TABLE ${schema}users
  RENAME COLUMN date TO created_at;
ALTER TABLE ${schema} users
  ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE;
