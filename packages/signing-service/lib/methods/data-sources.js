import cosmosFetch from '../services/cosmos/cosmos-fetch';

// eslint-disable-next-line import/prefer-default-export
export function getDataSources(clusterUrl) {
  return cosmosFetch(clusterUrl, `permissions/data-sources`);
}
