import fetch from 'isomorphic-fetch';
import {
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
} from '@datawallet/constants/urls';

export default async function getPersonalization(companyId) {
  const personalization = await fetch(
    `https://${BRAND_S3_BUCKET}/${WELL_KNOWN_COMPANY_URLS.personalization(
      companyId,
    )}`,
  ).then(x => x.json());
  return personalization;
}

export async function getLogoImage(companyId) {
  const personalization = await getPersonalization(companyId);

  return personalization.logo && personalization.logo.image;
}
