ALTER TABLE ${schema}activation_tokens
  ADD COLUMN activated_at TIMESTAMP WITH TIME ZONE;


INSERT INTO ${schema}activation_tokens (id, registration_initial_tier, activated_at) (
  SELECT gen_random_uuid(), id, '1970-01-01' FROM ${schema}users
  WHERE confirm_token IS NULL
);

UPDATE ${schema}users SET confirm_token = t.id
FROM ${schema}activation_tokens t
WHERE (
  t.registration_initial_tier = users.id::TEXT
);

UPDATE ${schema}activation_tokens t SET registration_initial_tier = NULL
FROM ${schema}users
WHERE (
  t.registration_initial_tier = users.id::TEXT
);