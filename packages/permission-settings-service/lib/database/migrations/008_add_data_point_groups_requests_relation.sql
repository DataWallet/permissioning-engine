ALTER TABLE ${schema}requests
  DROP COLUMN data_point_group_ids;

CREATE TABLE ${schema}data_point_groups_requests(
  data_point_group_id uuid NOT NULL REFERENCES ${schema}data_point_groups(id) ON DELETE CASCADE,
  request_id uuid NOT NULL REFERENCES ${schema}requests(id) ON DELETE CASCADE,
  PRIMARY KEY (data_point_group_id, request_id)
);
