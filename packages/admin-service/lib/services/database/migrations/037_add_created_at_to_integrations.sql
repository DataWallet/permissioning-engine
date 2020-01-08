ALTER TABLE ${schema}third_party_integrations
    ADD COLUMN created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE;


ALTER TABLE ${schema}third_party_credentials
    ADD COLUMN created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
    ADD COLUMN updated_at TIMESTAMP WITH TIME ZONE;