-- companies

CREATE TABLE companies(
  id uuid PRIMARY KEY,
  jwks jsonb
);

-- versions

CREATE TABLE versions(
  id uuid PRIMARY KEY,
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  created_at timestamp without time zone NOT NULL DEFAULT (NOW() at time zone 'utc')
);

CREATE INDEX ON versions(company_id);

CREATE INDEX ON versions(created_at DESC);

-- categories

CREATE TABLE categories(
  id uuid PRIMARY KEY,
  public_id uuid NOT NULL,
  version_id uuid NOT NULL REFERENCES versions(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text NOT NULL,
  display_order smallint NOT NULL
);

CREATE INDEX ON categories(public_id);

CREATE INDEX ON categories(version_id);

-- data sources

CREATE TABLE data_sources(
  id uuid PRIMARY KEY,
  public_id uuid NOT NULL,
  version_id uuid NOT NULL REFERENCES versions(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text NOT NULL,
  display_order smallint NOT NULL
);

CREATE INDEX ON data_sources(public_id);

CREATE INDEX ON data_sources(version_id);

-- data point groups

CREATE TABLE data_point_groups(
  id uuid PRIMARY KEY,
  public_id uuid NOT NULL,
  version_id uuid NOT NULL REFERENCES versions(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text NOT NULL,
  display_order smallint NOT NULL
);

CREATE INDEX ON data_point_groups(public_id);

CREATE INDEX ON data_point_groups(version_id);

CREATE TABLE data_point_groups_data_sources(
  data_point_group_id uuid NOT NULL REFERENCES data_point_groups(id) ON DELETE CASCADE,
  data_source_id uuid NOT NULL REFERENCES data_sources(id) ON DELETE CASCADE,
  PRIMARY KEY (data_point_group_id, data_source_id)
);

-- use cases

CREATE TABLE use_cases(
  id uuid PRIMARY KEY,
  public_id uuid NOT NULL,
  version_id uuid NOT NULL REFERENCES versions(id) ON DELETE CASCADE,
  category_id uuid NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  name text NOT NULL,
  short_description text NOT NULL,
  long_description text,
  default_setting boolean NOT NULL,
  warning_message text,
  required_message text,
  display_order smallint NOT NULL
);

CREATE INDEX ON use_cases(public_id);

CREATE INDEX ON use_cases(category_id);

CREATE INDEX ON use_cases(version_id);

CREATE TABLE data_point_groups_use_cases(
  data_point_group_id uuid NOT NULL REFERENCES data_point_groups(id) ON DELETE CASCADE,
  use_case_id uuid NOT NULL REFERENCES use_cases(id) ON DELETE CASCADE,
  PRIMARY KEY (data_point_group_id, use_case_id)
);

-- users

CREATE TABLE users(
  id uuid PRIMARY KEY
);

-- choices

CREATE TABLE choices(
  id uuid PRIMARY KEY DEFAULT public.gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  use_case_public_id uuid NOT NULL,
  is_opted_in boolean NOT NULL,
  tx_hash char(64),
  cosmos_success boolean,
  cosmos_error text,
  created_at timestamp without time zone NOT NULL DEFAULT (NOW() at time zone 'utc')
);

CREATE INDEX ON choices(company_id, user_id, created_at DESC);

CREATE INDEX ON choices(company_id, user_id);

CREATE INDEX ON choices(company_id);

CREATE INDEX ON choices(user_id);
