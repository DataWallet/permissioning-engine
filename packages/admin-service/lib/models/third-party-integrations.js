import {query} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * companyId: string
 * serviceName: string
 * action: import('@datawallet/constants/cosmos').Action
 * settings: {[x: string]: any}
 * createdAt: Date
 * updatedAt: Date
 * }} ThirdPartyIntegration
 * @returns {ThirdPartyIntegration}
 * */
const thirdPartyIntegration = row => {
  if (!row) {
    return null;
  }

  return {
    companyId: row.company_id,
    serviceName: row.service_name,
    action: row.action,
    settings: row.settings,
    createdAt: new Date(row.created_at),
    updatedAt: row.updated_at ? new Date(row.updated_at) : null,
  };
};

export async function getAllByCompanyId(companyId) {
  const result = await query(
    `
    SELECT * FROM ${postgresSchema}third_party_integrations WHERE company_id = $1
  `,
    [companyId],
  );
  return result.rows.map(thirdPartyIntegration);
}

export async function getAllByCompanyIdAndServiceName(companyId, serviceName) {
  const result = await query(
    `
    SELECT * FROM ${postgresSchema}third_party_integrations
    WHERE company_id = $1
    AND service_name = $2
  `,
    [companyId, serviceName],
  );
  return result.rows.map(thirdPartyIntegration);
}

export async function saveSettings({companyId, serviceName, action, settings}) {
  const result = await query(
    `
    INSERT INTO ${postgresSchema}third_party_integrations
    (company_id, service_name, action, settings, created_at, updated_at)
    VALUES ($1, $2, $3, $4, NOW(), NULL)
    ON CONFLICT(company_id, service_name, action) DO UPDATE
    SET settings = $4, updated_at = NOW()
    RETURNING *
  `,
    [companyId, serviceName, action, settings],
  );
  return thirdPartyIntegration(result.rows[0]).settings;
}

export async function removeSettings({companyId, serviceName, action}) {
  await query(
    `
    DELETE FROM ${postgresSchema}third_party_integrations
    WHERE
      company_id = $1
      AND service_name = $2
      AND action = $3
  `,
    [companyId, serviceName, action],
  );
}
