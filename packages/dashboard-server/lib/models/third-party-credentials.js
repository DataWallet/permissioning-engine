import {query} from '../services/database/query';

/**
 *
 * @typedef {{
 * accessToken: string
 * refreshToken: string
 * expiredAt?: Date
 * companyId: string
 * serviceName: string
 * }} ThirdPartyCredential
 * @returns {ThirdPartyCredential}
 * */
const thirdPartyCredential = row => {
  if (!row) {
    return null;
  }

  return {
    accessToken: row.access_token,
    refreshToken: row.refresh_token,
    expiredAt: row.expired_at,
    companyId: row.company_id,
    serviceName: row.service_name,
  };
};

export const getAll = async () => {
  const result = await query('SELECT * FROM third_party_credentials');
  return result.rows.map(thirdPartyCredential);
};

export const getAllByCompany = async companyId => {
  const result = await query(
    `SELECT * FROM third_party_credentials WHERE company_id = $1`,
    [companyId],
  );
  return thirdPartyCredential(result.rows[0]);
};

export async function saveCredentials({
  companyId,
  accessToken,
  refreshToken,
  tokenSecret,
  serviceName,
}) {
  await query(
    `
    INSERT INTO third_party_credentials
    (service_name, company_id, access_token, refresh_token, token_secret)
    VALUES ($1, $2, $3, $4, $5)
  `,
    [serviceName, companyId, accessToken, refreshToken, tokenSecret],
  );
}
