BEGIN;
ALTER TABLE ${schema}users DROP COLUMN IF EXISTS role;
CREATE TABLE ${schema}user_permissions(
    user_id uuid UNIQUE NOT NULL REFERENCES ${schema}users(id) ON DELETE CASCADE,
    permissions text[] DEFAULT '{}'
);

COMMIT;