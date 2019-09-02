import pg from 'pg';
import {readFileSync} from 'fs';
import {join} from 'path';
import {postgresDev} from '../../config';

export const connect = async () => {
  const client = new pg.Client(postgresDev);
  await client.connect();
  return client;
}

export const initialMigration = async () => {
    const client = await connect();
    const script = readFileSync(join(__dirname, '..', '000_create_migrations_table'));
    const query = client.query(script);
    query.on('end', () => { client.end(); });
}

export const runAllMigrations = async () => {
    // TODO: iterate over the migrations folder. 
    // Run all yet not applied migrations (by checking the value of the field
    // last_completed_migration in the migrations table) and update its value
}