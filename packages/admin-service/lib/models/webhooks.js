import {query} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {import('@datawallet/constants/cosmos').Action} Action
 * @typedef {{
 * companyId: string
 * serviceName: string
 * action: Action | '*'
 * active: boolean
 * thirdPartyId: string
 * }} Webhook
 * @returns {Webhook}
 * */
const webhook = row => {
  if (!row) {
    return null;
  }

  return {
    companyId: row.company_id,
    serviceName: row.service_name,
    action: row.action,
    active: row.active,
    thirdPartyId: row.third_party_id,
  };
};

/**
 * @param {string} companyId
 * @param {string} serviceName
 */
export async function findAllByCompanyIdAndServiceName(companyId, serviceName) {
  const result = await query(
    `
    SELECT * FROM ${postgresSchema}webhooks
    WHERE company_id = $1
    AND service_name = $2
  `,
    [companyId, serviceName],
  );
  return result.rows.map(webhook);
}

/**
 * @param {string} companyId
 * @param {string} serviceName
 * @param {Action | '*'} action
 * @param {string} serviceName
 */
export async function createOrUpdateWebhook(
  companyId,
  serviceName,
  action,
  thirdPartyId,
) {
  await query(
    `
    INSERT INTO ${postgresSchema}webhooks
    (company_id, service_name, action, third_party_id)
    VALUES ($1, $2, $3, $4)
    ON CONFLICT(company_id, service_name, action)
    DO UPDATE SET third_party_id = $4
    `,
    [companyId, serviceName, action, thirdPartyId],
  );
}

/**
 * @param {string} companyId
 * @param {string} serviceName
 * @param {Action | '*'} action
 */
export async function removeWebhook(
  companyId,
  serviceName,
  action,
  soft = true,
) {
  if (soft) {
    await query(
      `
      UPDATE ${postgresSchema}webhooks
      SET active = FALSE
      WHERE company_id = $1 AND service_name = $2 AND action = $3
      `,
      [companyId, serviceName, action],
    );
  } else {
    await query(
      `
      DELETE FROM ${postgresSchema}webhooks
      WHERE company_id = $1 AND service_name = $2 AND action = $3`,
      [companyId, serviceName, action],
    );
  }
}

/**
 *
 * @param {string} thirdPartyId
 * @returns {Promise<string>} companyId
 */
export async function getCompanyId(thirdPartyId) {
  const result = await query(
    `
      SELECT companyId from ${postgresSchema}webhooks
      WHERE third_party_id = $1
      LIMIT 1
    `,
    [thirdPartyId],
  );

  return result.rows[0] && result.rows[0].companyId;
}
