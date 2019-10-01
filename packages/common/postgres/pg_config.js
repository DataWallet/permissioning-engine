const postgres = {
  host: process.env.PGHOST || 'localhost',
  database: process.env.PGDATABASE || 'permissioning_engine',
  user: process.env.PGUSER || 'dw_user',
  password: process.env.PGPASSWORD || 'dw_pass',
  port: +process.env.PGPORT || 5432,
};

export default postgres;
