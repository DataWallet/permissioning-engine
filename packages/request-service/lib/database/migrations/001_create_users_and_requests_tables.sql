CREATE TABLE ${schema}users (
    id uuid PRIMARY KEY UNIQUE DEFAULT gen_random_uuid(),
    company_id uuid NOT NULL,
    date date NOT NULL,
    status text NOT NULL,
    emails jsonb[],
    phones jsonb[],
    addresses jsonb[]
);
