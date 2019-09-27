CREATE TABLE dashboard.users (
    id uuid PRIMARY KEY UNIQUE DEFAULT gen_random_uuid(),
    name text NOT NULL,
    email citext NOT NULL UNIQUE,
    password text,
    company_id uuid NOT NULL REFERENCES dashboard.companies(id),
    role integer,
    reset_pwd_token text,
    reset_pwd_exp date,
    confirm_token uuid UNIQUE DEFAULT gen_random_uuid()
);