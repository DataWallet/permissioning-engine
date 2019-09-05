CREATE TABLE users (
    id uuid PRIMARY KEY UNIQUE,
    name text NOT NULL,
    email citext NOT NULL UNIQUE,
    password text,
    "company_id" uuid NOT NULL REFERENCES companies(id),
    role integer,
    reset_pwd_token text,
    reset_pwd_exp date
);