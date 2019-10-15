CREATE TABLE ${schema}requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  action text NOT NULL,
  status text NOT NULL,
  requested_ts date NOT NULL,
  done_ts date,
  data_point_group_ids text[] NOT NULL,
  download_url text
);