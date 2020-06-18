import fetch from 'node-fetch';
import {
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
} from '@datawallet/constants/urls';

const TEMP_COMPANY_URLS = {
  // TODO: add admin settings to set that up later.
  homePageUrl: 'https://www.americanhomes4rent.com',
  helpUrl: 'https://www.americanhomes4rent.com/contact',
};

export default async function getPublicData(companyId) {
  const publicData = await fetch(
    `https://${BRAND_S3_BUCKET}/${WELL_KNOWN_COMPANY_URLS.publicData(
      companyId,
    )}?cb=${Date.now()}`,
    {cache: 'no-cache'},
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
