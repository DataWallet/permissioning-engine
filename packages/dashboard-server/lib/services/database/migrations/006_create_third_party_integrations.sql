CREATE TABLE dashboard.third_party_integrations (
    company_id uuid NOT NULL REFERENCES dashboard.companies(id),
    service_name text NOT NULL,
    action integer NOT NULL,
    settings jsonb,
    PRIMARY KEY (company_id,service_name,action)
);