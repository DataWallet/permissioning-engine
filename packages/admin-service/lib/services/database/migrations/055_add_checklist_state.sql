ALTER TABLE ${schema}companies
  ADD COLUMN checklist_state jsonb DEFAULT '{}';
