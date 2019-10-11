import fetch from 'isomorphic-fetch';

import {SIGNING_SERVICE_URL} from '@datawallet/constants/urls';

export default function(url, {userId, companyId}) {
  const response = fetch(
    `${SIGNING_SERVICE_URL}/${url}?companyId=${companyId}`,
  );
  return response.then(x => x.json());
}
