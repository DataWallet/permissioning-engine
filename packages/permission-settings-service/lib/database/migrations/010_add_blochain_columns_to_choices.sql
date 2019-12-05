ALTER TABLE ${schema}choices
  DROP COLUMN tx_hash,
  ADD COLUMN tx_details jsonb DEFAULT '{}';

