import {query} from '../query';

/**
 *
 * @typedef {{
 * accessToken: string
 * refreshToken: string
 * expiredAt?: date
 * companyId: uuid
 * serviceName: string
 * }} ThirdPartyCredential
 * @returns {ThirdPartyCredential}
 * */
const thirdPartyCredential = row => {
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
