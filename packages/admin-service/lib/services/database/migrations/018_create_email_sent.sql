BEGIN;

ALTER TABLE ${schema}users ALTER COLUMN name DROP NOT NULL;
CREATE TABLE ${schema}user_emails_sent (
    user_id uuid NOT NULL REFERENCES ${schema}users(id) ON DELETE CASCADE,
    email_type text NOT NULL,
    sent_at timestamp with time zone,
    PRIMARY KEY (user_id, email_type)
);

COMMIT;