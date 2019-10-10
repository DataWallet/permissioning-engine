-- This is inspired HEAVILY by https://github.com/voxpelli/node-connect-pg-simple/table.sql
CREATE TABLE ${schema}user_sessions (
  "sid" varchar NOT NULL COLLATE "default",
	"sess" json NOT NULL,
	"expire" timestamp(6) NOT NULL,
  CONSTRAINT "session_pkey" PRIMARY KEY ("sid") NOT DEFERRABLE INITIALLY IMMEDIATE
)
WITH (OIDS=FALSE);