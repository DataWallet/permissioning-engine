CREATE TABLE dashboard.third_party_credentials (
    access_token text NOT NULL,
    refresh_token text,
    token_secret text,
    expired_at date,
    company_id uuid NOT NULL REFERENCES dashboard.companies(id),
    service_name text NOT NULL,
    PRIMARY KEY (company_id,service_name)
);