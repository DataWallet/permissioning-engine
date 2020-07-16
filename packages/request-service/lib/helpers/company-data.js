import fetch from 'node-fetch';
import {ADMIN_SERVICE_URL} from '@datawallet/constants/urls';

const TEMP_COMPANY_URLS = {
  // TODO: add admin settings to set that up later.
  homePageUrl: 'https://www.americanhomes4rent.com',
  helpUrl: 'https://www.americanhomes4rent.com/contact',
};

export default async function getPublicData(companyId) {
  const publicData = await fetch(
    `${ADMIN_SERVICE_URL}/unprotected/company/${companyId}/public-data`,
  )
    .then(x => x.json())
    .catch(() => ({
      id: companyId,
      name: '#COMPANY_NAME_MISSING',
    }));

  return {
    ...TEMP_COMPANY_URLS,
    ...publicData,
  };
}
