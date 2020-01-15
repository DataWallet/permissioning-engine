CREATE TYPE business_category_types AS ENUM ('buyers', 'shares');

CREATE TABLE ${schema}data_point_groups_business_categories(
  data_point_group_id uuid REFERENCES ${schema}data_point_groups(id) ON UPDATE CASCADE ON DELETE CASCADE,
  business_category_id uuid REFERENCES ${schema}business_categories (id) ON DELETE CASCADE,
  business_category_type business_category_types ,
  CONSTRAINT data_point_groups_business_categories_pkey PRIMARY KEY (data_point_group_id, business_category_id, business_category_type)
);
