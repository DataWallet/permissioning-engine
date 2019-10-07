CREATE TABLE ${schema}users (
    id text PRIMARY KEY,
    date date NOT NULL,
    status text NOT NULL,
    emails text[],
    phones text[],
    addresses text[]
);

CREATE TABLE ${schema}requests (
    id uuid PRIMARY KEY,
    user_id text NOT NULL FOREIGN KEY REFERENCES ${schema}users(id),
    action text NOT NULL,
    requested_ts date NOT NULL,
    done_ts date,
    emails text[],
    phones text[],
    addresses text[],
);