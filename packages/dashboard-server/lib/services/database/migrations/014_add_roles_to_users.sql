-- ALTER TABLE users DROP COLUMN IF EXISTS role;


-- CREATE TABLE user_permissions (
--   user_id uuid REFERENCES users (id) ON UPDATE CASCADE ON DELETE CASCADE,
--   permission text,
--   CONSTRAINT user_permissions_pkey PRIMARY KEY (user_id, permission)
-- );
