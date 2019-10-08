CREATE TABLE ${schema}users (
    id uuid PRIMARY KEY UNIQUE DEFAULT gen_random_uuid(),
    company_id uuid NOT NULL,
    date date NOT NULL,
    status text NOT NULL,
    emails jsonb[],
    phones jsonb[],
    addresses text[]
);

CREATE TABLE ${schema}requests (
    id uuid PRIMARY KEY UNIQUE DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES ${schema}users (id),
    action text NOT NULL,
    status text NOT NULL,
    requested_ts date NOT NULL,
    done_ts date,
    emails jsonb[],
    phones jsonb[],
    addresses text[]
);