import fetch from 'node-fetch';
import {ADMIN_SERVICE_URL} from '@datawallet/constants/urls';
import DEFAULT_PERSONALIZATION from '@datawallet/common/shared/default-company-data';

export default async function getPersonalization(companyId) {
  const personalization = await fetch(
    `${ADMIN_SERVICE_URL}/unprotected/company/${companyId}/personalization`,
  )
    .then(x => x.json())
    .catch(() => DEFAULT_PERSONALIZATION);
  return personalization;
}

export async function getLogoImage(companyId) {
  const personalization = await getPersonalization(companyId);

  return personalization.logo && personalization.logo.image;
}
