CREATE TABLE dashboard.sessions (
    user_id uuid REFERENCES dashboard.users(id),
    token_id text PRIMARY KEY,
    iss_at text,
    exp_in text
);