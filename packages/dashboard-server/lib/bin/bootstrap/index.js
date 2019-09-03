import debugConfig from 'debug';
import pg from 'pg';

const debug = debugConfig(`${process.env.SERVICE_NAME}:bootstrap/postgres`);

const createClient = async config => {
  const client = new pg.Client(config);
  await client.connect();
  await client.query('SELECT 1 + 1');
  return client;
};

/* eslint-disable no-underscore-dangle */
let __client;

export default async function bootstrapPostgresql(config) {
  const replicas = [];
  if (
    (process.env.NODE_ENV === 'staging' ||
      process.env.NODE_ENV === 'production') &&
    process.env.PGREPLICA_1_PGDATABASE
  ) {
    // quickfix. todo: change this to allow
    // arbitrary numbers of replicas
    replicas.push({
      ...config,
      host: process.env.PGREPLICA_1_PGHOST,
      database: process.env.PGREPLICA_1_PGDATABASE,
      port: process.env.PGREPLICA_1_PGPORT,
      username: process.env.PGREPLICA_1_PGUSER,
      password: process.env.PGREPLICA_1_PGPASSWORD,
    });
  }

  __client = createClient({
    ...config,
    replicas,
  });

  debug('connected');

  return {client: __client};
}

export async function getClient(config) {
  if (!__client) {
    await bootstrapPostgresql({}, config);
  }
  return __client;
}
