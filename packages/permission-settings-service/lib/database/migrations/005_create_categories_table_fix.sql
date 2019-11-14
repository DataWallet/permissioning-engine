CREATE TABLE IF NOT EXISTS ${schema}categories(
    id uuid PRIMARY KEY,
    company_id uuid NOT NULL,
    name text NOT NULL,
    description text NOT NULL,
    use_case_ids uuid[] NOT NULL
);
