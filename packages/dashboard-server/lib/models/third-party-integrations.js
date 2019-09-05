import {ACTIONS} from '@datawallet/constants/cosmos';
import {query} from '../services/database/query';

export const ACTION_ENUM = [ACTIONS.DOWNLOAD, ACTIONS.DELETE, ACTIONS.LOOKUP];
/**
 *
 * @typedef {{
 * companyId: string
 * serviceName: string
 * action: 'download'|'delete'|'lookup'
 * settings: {[x: string]: any}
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
    action: ACTION_ENUM[row.action],
    settings: row.settings,
  };
};

export async function getAllByCompanyId(companyId) {
  const result = await query(
    `
    SELECT * FROM third_party_integrations WHERE company_id = $1
  `,
    [companyId],
  );
  return result.rows.map(thirdPartyIntegration);
}

export async function getAllByUserIdAndServiceName(userId, serviceName) {
  const result = await query(
    `
    SELECT * FROM third_party_integrations
    INNER JOIN users
    ON users.company_id = third_party_integrations.company_id
    WHERE users.id = $1
    AND third_party_integrations.service_name = $2
  `,
    [userId, serviceName],
  );
  return result.rows.map(thirdPartyIntegration);
}

export async function saveSettings({companyId, serviceName, action, settings}) {
  await query(
    `
    INSERT INTO third_party_integrations
    (company_id, service_name, action, settings)
    VALUES ($1, $2, $3, $4)
    ON CONFLICT(company_id, service_name, action) DO UPDATE
    SET settings = $4
  `,
    [companyId, serviceName, ACTION_ENUM.indexOf(action), settings],
  );
}
