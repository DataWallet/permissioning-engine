CREATE TABLE server.users (
    id text PRIMARY KEY UNIQUE DEFAULT,
    cosmos_address text PRIMARY KEY UNIQUE DEFAULT,
    public_key text PRIMARY KEY UNIQUE DEFAULT,
    private_key text PRIMARY KEY UNIQUE DEFAULT    
);