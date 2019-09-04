import {query} from '../query';

export const getAll = async () => {
  const {results} = await query('SELECT * FROM third_party_credentials');
  return results;
};

export const getOne = async id => {
  // TODO: Return a third-party-credential
  const {result} = await query(
    `SELECT * FROM third_party_credentials WHERE id = $1`,
    [id],
  );
  return result;
};

/**
 *
 * @typedef {{
 * accessToken: string
 * refreshToken: string
 * expiredAt?: date
 * companyId: uuid
 * serviceName: string
 * }} ThirdPartyCredential
 */

/**
 *
 * @param {ThirdPartyCredential} param0
 */
const thirdPartyCredential = ({
  accessToken,
  refreshToken,
  expiredAt,
  companyId,
  serviceName,
}) => {
  return {
    accessToken,
    refreshToken,
    expiredAt,
    companyId,
    serviceName,
  };
};

export default thirdPartyCredential;
