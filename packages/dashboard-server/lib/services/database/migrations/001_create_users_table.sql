CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email text UNIQUE,
    password text,
    "companyId" text,
    role text
);