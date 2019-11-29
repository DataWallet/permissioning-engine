ALTER TABLE ${schema}data_point_groups  RENAME COLUMN data_object_id TO external_id;
ALTER TABLE ${schema}data_point_groups ADD COLUMN ccpa_pi_tag text NOT NULL;