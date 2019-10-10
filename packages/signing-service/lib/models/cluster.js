import {query} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * companyId: string
 * cosmosRestUrl: string
 * }} Cluster
 *
 * @returns {Cluster}
 */
const cluster = row => {
  if (!row) {
    return null;
  }

  return {
    companyId: row.company_id,
    cosmosRestUrl: row.cosmos_rest_url,
  };
};

export const getOne = async companyId => {
  const result = await query(
    `SELECT * FROM ${postgresSchema}clusters WHERE company_id = $1`,
    [companyId],
  );
  return cluster(result.rows[0]);
};

export const getAll = async () => {
  const result = await query(`SELECT * FROM ${postgresSchema}clusters`);
  return result.rows.map(cluster);
};

export async function createCluster({companyId, cosmosRestUrl}) {
  if (!companyId) {
    throw new Error('`companyId` is mandatory');
  }
  if (!cosmosRestUrl) {
    throw new Error('`cosmosRestUrl` is mandatory');
  }

  await query(
    `INSERT INTO ${postgresSchema}clusters
      (company_id, cosmos_rest_url)
      VALUES (
        $1,
        $2
      )`,
    [companyId, cosmosRestUrl],
  );
}
