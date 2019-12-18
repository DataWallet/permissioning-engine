CREATE INDEX users_date_idx ON ${schema}users(date DESC);
CREATE INDEX users_primary_email ON ${schema}users((emails[1]->>'id'));