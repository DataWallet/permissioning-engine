import fetch from '../../utils/fetch-integration';

const HUBSPOT_API_ROOT = 'https://api.hubapi.com';

export default function fetchHubspot({path, ...options}) {
  return fetch({
    path: `${HUBSPOT_API_ROOT}${path}`,
    ...options,
  });
}
