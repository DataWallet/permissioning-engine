import fetch from 'isomorphic-fetch';
import {
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
} from '@datawallet/constants/urls';

export default async function getPublicData(companyId) {
  const publicData = await fetch(
    `https://${BRAND_S3_BUCKET}/${WELL_KNOWN_COMPANY_URLS.publicData(
      companyId,
    )}`,
  ).then(x => x.json());
  return publicData;
}
