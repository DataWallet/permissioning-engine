CREATE TABLE ${schema}business_categories (
  id uuid PRIMARY KEY DEFAULT public.gen_random_uuid(),
  public_id uuid NOT NULL,
  version_id uuid NOT NULL REFERENCES ${schema}versions(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text NOT NULL,
  display_order smallint NOT NULL
);

CREATE TYPE ${schema}business_category_types AS ENUM ('buyers', 'shares');

CREATE TABLE ${schema}business_categories_data_point_groups(
  business_category_id uuid REFERENCES ${schema}business_categories (id) ON DELETE CASCADE,
  data_point_group_id uuid REFERENCES ${schema}data_point_groups(id) ON UPDATE CASCADE ON DELETE CASCADE,
  business_category_type ${schema}business_category_types,
  PRIMARY KEY (data_point_group_id, business_category_id, business_category_type)
);
