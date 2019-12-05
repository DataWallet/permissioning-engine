ALTER TABLE ${schema}data_point_groups
  ADD COLUMN external_id text,
  ADD COLUMN ccpa_pi_tag text;
