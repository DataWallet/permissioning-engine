CREATE TABLE ${schema}activation_tokens (
    id uuid PRIMARY KEY UNIQUE DEFAULT gen_random_uuid(),
    registration_initial_tier TEXT,
    registration_initial_intent TEXT
);

INSERT INTO ${schema}activation_tokens (id) (
    SELECT confirm_token FROM ${schema}users
    WHERE confirm_token IS NOT NULL
);

ALTER TABLE ${schema}users
    ADD FOREIGN KEY (confirm_token) REFERENCES ${schema}activation_tokens(id)
        ON DELETE SET NULL
        ON UPDATE CASCADE;