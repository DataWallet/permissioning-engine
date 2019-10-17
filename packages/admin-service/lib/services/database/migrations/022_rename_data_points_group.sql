ALTER TABLE ${schema}data_points_group RENAME TO data_point_groups;

ALTER TABLE ${schema}use_case_data_points_group RENAME COLUMN data_points_group_id TO data_point_groups_id;
ALTER TABLE ${schema}use_case_data_points_group RENAME CONSTRAINT use_case_data_points_group_data_points_group_id_fkey TO use_case_data_point_groups_data_point_groups_id_fkey;
ALTER TABLE ${schema}use_case_data_points_group RENAME TO use_case_data_point_groups;



