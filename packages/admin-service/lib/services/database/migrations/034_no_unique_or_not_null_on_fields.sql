ALTER TABLE ${schema}data_point_groups ALTER COLUMN external_id DROP NOT NULL;
ALTER TABLE ${schema}data_point_groups DROP CONSTRAINT data_points_group_data_object_id_key;
ALTER TABLE ${schema}data_point_groups ALTER COLUMN description DROP NOT NULL;


