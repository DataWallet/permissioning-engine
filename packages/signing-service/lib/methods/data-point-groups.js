import cosmosFetch from '../services/cosmos/cosmos-fetch';

// eslint-disable-next-line import/prefer-default-export
export function getDataPointGroups(clusterUrl) {
  return cosmosFetch(clusterUrl, `permissions/data-point-groups`);
}
