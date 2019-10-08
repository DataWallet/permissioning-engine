import {query} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * requestId: string
 * companyId: string
 * userId: string
 * }} Request
 *
 * @returns {Request}
 */
const request = row => {
  if (!row) {
    return null;
  }

  return {
    requestId: row.request_id,
    companyId: row.company_id,
    userId: row.user_id,
  };
};

export const getOne = async requestId => {
  const result = await query(
    `SELECT * FROM ${postgresSchema}requests WHERE request_id = $1`,
    [requestId],
  );
  return request(result.rows[0]);
};

export const insertOne = async ({requestId, companyId, userId}) => {
  await query(
    `
    INSERT INTO ${postgresSchema}requests
    (request_id, company_id, user_id)
    VALUES ($1, $2, $3)
    ON CONFLICT DO NOTHING
  `,
    [requestId, companyId, userId],
  );
};
