CREATE TABLE ${schema}use_case_data_points_group (
  use_case_id int REFERENCES ${schema}use_case (id) ON UPDATE CASCADE ON DELETE CASCADE,
  data_points_group_id int REFERENCES ${schema}data_points_group(id) ON DELETE CASCADE,
  CONSTRAINT use_case_data_points_group_pkey PRIMARY KEY (use_case_id, data_points_group_id)
);
