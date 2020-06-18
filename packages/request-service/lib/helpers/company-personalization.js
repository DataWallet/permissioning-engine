import fetch from 'node-fetch';
import {
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
} from '@datawallet/constants/urls';
import DEFAULT_PERSONALIZATION from '@datawallet/common/shared/default-company-data';

export default async function getPersonalization(companyId) {
  const personalization = await fetch(
    `https://${BRAND_S3_BUCKET}/${WELL_KNOWN_COMPANY_URLS.personalization(
      companyId,
    )}?cb=${Date.now()}`,
    {cache: 'no-cache'},
  )
    .then(x => x.json())
    .catch(() => DEFAULT_PERSONALIZATION);
  return personalization;
}

export async function getLogoImage(companyId) {
  const personalization = await getPersonalization(companyId);

  return personalization.logo && personalization.logo.image;
}
