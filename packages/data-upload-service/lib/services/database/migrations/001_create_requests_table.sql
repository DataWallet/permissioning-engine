CREATE TABLE ${schema}requests (
    request_id uuid PRIMARY KEY UNIQUE,
    company_id uuid,
    user_id uuid
);

CREATE INDEX requests_company_id_idx ON ${schema}requests (company_id);