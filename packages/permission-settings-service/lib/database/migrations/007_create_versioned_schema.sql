-- companies

CREATE TABLE ${schema}companies(
  id uuid PRIMARY KEY,
  jwks jsonb
);

-- versions

CREATE TABLE ${schema}versions(
  id uuid PRIMARY KEY DEFAULT public.gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES ${schema}companies(id) ON DELETE CASCADE,
  created_at timestamp without time zone NOT NULL DEFAULT (NOW() at time zone 'utc')
);

-- CREATE INDEX ON ${schema}versions(company_id); -- remove

-- CREATE INDEX ON ${schema}versions(created_at DESC); -- remove

CREATE INDEX ON ${schema}versions(company_id, created_at DESC);

-- use_case_categories

CREATE TABLE ${schema}use_case_categories(
  id uuid PRIMARY KEY DEFAULT public.gen_random_uuid(),
  public_id uuid NOT NULL,
  version_id uuid NOT NULL REFERENCES ${schema}versions(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text NOT NULL,
  display_order smallint NOT NULL
);

-- CREATE INDEX ON ${schema}use_case_categories(public_id); -- useless

CREATE INDEX ON ${schema}use_case_categories(version_id);

-- data sources

CREATE TABLE ${schema}data_sources(
  id uuid PRIMARY KEY DEFAULT public.gen_random_uuid(),
  public_id uuid NOT NULL,
  version_id uuid NOT NULL REFERENCES ${schema}versions(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text NOT NULL,
  display_order smallint NOT NULL
);

CREATE INDEX ON ${schema}data_sources(public_id);

CREATE INDEX ON ${schema}data_sources(version_id);

-- data point groups

CREATE TABLE ${schema}data_point_groups(
  id uuid PRIMARY KEY DEFAULT public.gen_random_uuid(),
  public_id uuid NOT NULL,
  version_id uuid NOT NULL REFERENCES ${schema}versions(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text NOT NULL,
  display_order smallint NOT NULL
);

CREATE INDEX ON ${schema}data_point_groups(public_id);

CREATE INDEX ON ${schema}data_point_groups(version_id);

CREATE TABLE ${schema}data_point_groups_data_sources(
  data_point_group_id uuid NOT NULL REFERENCES ${schema}data_point_groups(id) ON DELETE CASCADE,
  data_source_id uuid NOT NULL REFERENCES ${schema}data_sources(id) ON DELETE CASCADE,
  PRIMARY KEY (data_point_group_id, data_source_id)
);

CREATE INDEX ON ${schema}data_point_groups_data_sources(data_point_group_id);

CREATE INDEX ON ${schema}data_point_groups_data_sources(data_source_id);

-- use cases

CREATE TABLE ${schema}use_cases(
  id uuid PRIMARY KEY DEFAULT public.gen_random_uuid(),
  public_id uuid NOT NULL,
  version_id uuid NOT NULL REFERENCES ${schema}versions(id) ON DELETE CASCADE,
  category_id uuid NOT NULL REFERENCES ${schema}use_case_categories(id) ON DELETE CASCADE,
  name text NOT NULL,
  short_description text NOT NULL,
  long_description text,
  default_setting boolean NOT NULL,
  warning_message text,
  required_message text,
  display_order smallint NOT NULL
);

CREATE INDEX ON ${schema}use_cases(public_id);

CREATE INDEX ON ${schema}use_cases(category_id);

CREATE INDEX ON ${schema}use_cases(version_id);

CREATE TABLE ${schema}data_point_groups_use_cases(
  data_point_group_id uuid NOT NULL REFERENCES ${schema}data_point_groups(id) ON DELETE CASCADE,
  use_case_id uuid NOT NULL REFERENCES ${schema}use_cases(id) ON DELETE CASCADE,
  PRIMARY KEY (data_point_group_id, use_case_id)
);

CREATE INDEX ON ${schema}data_point_groups_use_cases(data_point_group_id);

CREATE INDEX ON ${schema}data_point_groups_use_cases(use_case_id);

-- users

CREATE TABLE ${schema}users(
  id uuid PRIMARY KEY,
  created_at timestamp without time zone NOT NULL DEFAULT (NOW() at time zone 'utc')
);

-- choices

CREATE TABLE ${schema}choices(
  id uuid PRIMARY KEY DEFAULT public.gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES ${schema}companies(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES ${schema}users(id) ON DELETE CASCADE,
  use_case_public_id uuid NOT NULL,
  is_opted_in boolean NOT NULL,
  tx_hash char(64),
  cosmos_success boolean,
  cosmos_error text,
  created_at timestamp without time zone NOT NULL DEFAULT (NOW() at time zone 'utc')
);

-- CREATE INDEX ON ${schema}choices(company_id, user_id, created_at DESC); -- ??

-- CREATE INDEX ON ${schema}choices(company_id, user_id); -- ??

-- CREATE INDEX ON ${schema}choices(company_id); -- ??

CREATE INDEX ON ${schema}choices(user_id); -- ?? - maybe for activity stream

-- CREATE INDEX ON ${schema}choices(use_case_public_id); -- ??

-- CREATE INDEX ON ${schema}choices(created_at) DESC; -- ??

CREATE INDEX ON ${schema}choices(user_id, use_case_public_id);
