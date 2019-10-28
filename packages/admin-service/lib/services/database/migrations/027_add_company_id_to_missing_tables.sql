ALTER TABLE ${schema}use_case_categories
  ADD COLUMN company_id uuid NOT NULL,
  ADD FOREIGN KEY (company_id) REFERENCES ${schema}companies(id) ON DELETE CASCADE;

ALTER TABLE ${schema}use_case
  ADD COLUMN company_id uuid NOT NULL,
  ADD FOREIGN KEY (company_id) REFERENCES ${schema}companies(id) ON DELETE CASCADE;

ALTER TABLE ${schema}data_point_groups
  ADD COLUMN company_id uuid NOT NULL,
  ADD FOREIGN KEY (company_id) REFERENCES ${schema}companies(id) ON DELETE CASCADE;

ALTER TABLE ${schema}data_sources
  ADD COLUMN company_id uuid NOT NULL,
  ADD FOREIGN KEY (company_id) REFERENCES ${schema}companies(id) ON DELETE CASCADE;
