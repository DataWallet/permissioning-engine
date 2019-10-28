CREATE TABLE ${schema} data_point_groups_data_sources (
  data_point_group_id uuid REFERENCES ${schema}data_point_groups(id) ON UPDATE CASCADE ON DELETE CASCADE,
  data_source_id uuid REFERENCES ${schema}data_sources(id) ON DELETE CASCADE,
  CONSTRAINT data_point_groups_data_sources_group_pkey PRIMARY KEY (data_point_group_id, data_source_id)
);
