ALTER TABLE ${schema}pending_requests
  ALTER COLUMN date TYPE TIMESTAMP WITH TIME ZONE;

ALTER TABLE ${schema}third_party_credentials
  ALTER COLUMN expired_at TYPE TIMESTAMP WITH TIME ZONE;

ALTER TABLE ${schema}users
  ALTER COLUMN reset_pwd_exp TYPE TIMESTAMP WITH TIME ZONE;
