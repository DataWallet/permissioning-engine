import {query} from '@datawallet/common/node/postgres/query';
import {postgresSchema} from '../config';

/**
 *
 * @typedef {{
 * accessToken: string
 * refreshToken: string
 * tokenSecret: string
 * expiredAt?: Date
 * companyId: string
 * serviceName: string
 * createdAt: Date
 * updatedAt: Date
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
    tokenSecret: row.token_secret,
    expiredAt: row.expired_at,
    companyId: row.company_id,
    serviceName: row.service_name,
    createdAt: new Date(row.created_at),
    updatedAt: row.updated_at ? new Date(row.updated_at) : null,
  };
};

export async function getAll() {
  const result = await query(
    `SELECT * FROM ${postgresSchema}third_party_credentials`,
  );
  return result.rows.map(thirdPartyCredential);
}

export async function getAllByCompany(companyId) {
  const result = await query(
    `SELECT * FROM ${postgresSchema}third_party_credentials WHERE company_id = $1`,
    [companyId],
  );
  return result.rows.map(thirdPartyCredential);
}

export async function findByCompanyIdAndServiceName(companyId, serviceName) {
  const result = await query(
    `
    SELECT * FROM ${postgresSchema}third_party_credentials t
    WHERE t.company_id = $1
    AND t.service_name = $2
    LIMIT 1
  `,
    [companyId, serviceName],
  );
  return thirdPartyCredential(result.rows[0]);
}

export async function findByUserIdAndServiceName(userId, serviceName) {
  const result = await query(
    `
    SELECT * FROM ${postgresSchema}third_party_credentials t
    INNER JOIN ${postgresSchema}users u
    ON u.company_id = t.company_id
    WHERE u.id = $1
    AND t.service_name = $2
    LIMIT 1
  `,
    [userId, serviceName],
  );
  return thirdPartyCredential(result.rows[0]);
}

export async function saveCredentials({
  companyId,
  accessToken,
  refreshToken,
  tokenSecret,
  serviceName,
}) {
  await query(
    `
    INSERT INTO ${postgresSchema}third_party_credentials
    (service_name, company_id, access_token, refresh_token, token_secret, created_at, updated_at)
    VALUES ($1, $2, $3, $4, $5, NOW(), NULL)
    ON CONFLICT(service_name, company_id) DO UPDATE
      SET
        access_token=$3,
        refresh_token=$4,
        token_secret=$5,
        updated_at=NOW(),
        expired_at=NULL
  `,
    [serviceName, companyId, accessToken, refreshToken, tokenSecret],
  );
}

export function updateToken({
  accessToken,
  refreshToken,
  companyId,
  serviceName,
}) {
  const params = [accessToken, serviceName, companyId];
  if (refreshToken) {
    params.push(refreshToken);
  }
  return query(
    `
    UPDATE ${postgresSchema}third_party_credentials
    SET
      access_token = $1,
      ${refreshToken ? 'refresh_token = $4,' : ''}
      updated_at = NOW()
    WHERE service_name=$2 AND company_id=$3
  `,
    params,
  );
}

export function invalidateCredentials({companyId, serviceName}) {
  return query(
    `
    UPDATE ${postgresSchema}third_party_credentials
    SET expired_at = NOW()
    WHERE service_name=$1 AND company_id=$2
  `,
    [serviceName, companyId],
  );
}
