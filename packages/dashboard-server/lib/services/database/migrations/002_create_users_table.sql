CREATE TABLE users (
    id uuid PRIMARY KEY UNIQUE,
    name text NOT NULL UNIQUE,
    email text NOT NULL UNIQUE,
    password text NOT NULL,
    "companyId" uuid NOT NULL REFERENCES companies(id),
    role integer,
    reset_pwd_token text,
    reset_pwd_exp text
);