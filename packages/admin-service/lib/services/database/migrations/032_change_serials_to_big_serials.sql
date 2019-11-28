ALTER TABLE ${schema}audit_log
  ALTER COLUMN id SET DATA TYPE bigint;

ALTER TABLE ${schema}draft
  ALTER COLUMN id SET DATA TYPE bigint;