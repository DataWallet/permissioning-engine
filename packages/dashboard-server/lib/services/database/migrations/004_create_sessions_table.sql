CREATE TABLE ${schema}sessions (
    user_id uuid REFERENCES ${schema}users(id),
    token_id text PRIMARY KEY,
    iss_at text,
    exp_in text
);