ALTER TABLE ${schema}companies
  ADD COLUMN custom_subdomain text UNIQUE;

CREATE INDEX company_custom_subdomain_idx ON ${schema}companies (custom_subdomain);
