ALTER TABLE ${schema}requests
  ADD COLUMN data jsonb DEFAULT '{}';
