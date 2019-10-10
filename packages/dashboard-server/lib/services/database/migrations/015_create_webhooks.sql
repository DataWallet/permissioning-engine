CREATE TABLE ${schema}webhooks (
  company_id uuid NOT NULL REFERENCES ${schema}companies(id) ON UPDATE CASCADE ON DELETE CASCADE,
  service_name TEXT NOT NULL,
  action integer NOT NULL,
  active BOOLEAN DEFAULT TRUE,
  third_party_id text,

  PRIMARY KEY (company_id, service_name, action)
);
