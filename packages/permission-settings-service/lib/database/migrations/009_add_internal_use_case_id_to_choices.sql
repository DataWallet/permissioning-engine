ALTER TABLE ${schema}choices
  ADD COLUMN use_case_id uuid NOT NULL REFERENCES ${schema}use_cases(id) ON DELETE CASCADE;

CREATE INDEX ON ${schema}choices(use_case_id);