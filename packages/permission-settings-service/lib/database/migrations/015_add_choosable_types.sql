CREATE TABLE ${schema}choosable_types(
  id varchar(256) PRIMARY KEY
);

INSERT INTO ${schema}choosable_types (id)
VALUES ('use_case'),
       ('sale'),
       ('share');

ALTER TABLE ${schema}choices
  ADD COLUMN choosable_type_id varchar(256) NOT NULL DEFAULT 'use_case' REFERENCES ${schema}choosable_types(id) ON DELETE CASCADE;

ALTER TABLE ${schema}choices ALTER COLUMN choosable_type_id DROP DEFAULT;

ALTER TABLE ${schema}choices RENAME COLUMN use_case_public_id TO choosable_public_id;
ALTER TABLE ${schema}choices RENAME COLUMN use_case_id TO choosable_id;

ALTER TABLE ${schema}choices DROP CONSTRAINT choices_use_case_id_fkey;

CREATE INDEX ON ${schema}choices(user_id, choosable_public_id, choosable_type_id);
