ALTER TABLE ${schema}requests
  ADD COLUMN tx_details jsonb DEFAULT '{}';
