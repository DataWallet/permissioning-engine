CREATE TABLE ${schema}wallets (
    user_id text PRIMARY KEY,
    company_id uuid REFERENCES ${schema}clusters (company_id),
    cosmos_address text NOT NULL UNIQUE,
    public_key text NOT NULL UNIQUE,
    private_key text NOT NULL UNIQUE
);