ALTER TABLE ${schema}use_case_categories
  DROP COLUMN id CASCADE,
  DROP COLUMN use_cases_display_order,
  ADD COLUMN id uuid NOT NULL DEFAULT gen_random_uuid(),
  ADD PRIMARY KEY (id),
  ADD COLUMN use_cases_display_order uuid[] DEFAULT '{}';

ALTER TABLE ${schema}use_case
  DROP COLUMN id CASCADE,
  DROP COLUMN use_case_category_id CASCADE,
  ADD COLUMN id uuid NOT NULL DEFAULT gen_random_uuid(),
  ADD PRIMARY KEY (id),
  ADD COLUMN use_case_category_id uuid REFERENCES ${schema}use_case_categories(id) ON DELETE CASCADE;

ALTER TABLE ${schema}data_point_groups
  DROP COLUMN id CASCADE,
  ADD COLUMN id uuid NOT NULL DEFAULT gen_random_uuid(),
  ADD PRIMARY KEY (id);

ALTER TABLE ${schema}data_sources
  DROP COLUMN id CASCADE,
  ADD COLUMN id uuid NOT NULL DEFAULT gen_random_uuid(),
  ADD PRIMARY KEY (id);

ALTER TABLE ${schema}use_case_data_point_groups
  DROP COLUMN use_case_id CASCADE,
  DROP COLUMN data_point_groups_id CASCADE,
  ADD COLUMN use_case_id uuid REFERENCES ${schema}use_case(id) ON DELETE CASCADE,
  ADD COLUMN data_point_groups_id uuid REFERENCES ${schema}data_point_groups(id) ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ${schema}data_display_orders
  DROP COLUMN id CASCADE,
  DROP COLUMN data_sources,
  DROP COLUMN data_point_groups,
  DROP COLUMN use_case_categories,
  ADD COLUMN id uuid NOT NULL DEFAULT gen_random_uuid(),
  ADD PRIMARY KEY (id),
  ADD COLUMN data_sources uuid[] DEFAULT '{}',
  ADD COLUMN data_point_groups uuid[] DEFAULT '{}',
  ADD COLUMN use_case_categories uuid[] DEFAULT '{}';
