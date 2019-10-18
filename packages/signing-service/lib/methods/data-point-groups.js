import cosmosFetch from '../services/cosmos/cosmos-fetch';

// eslint-disable-next-line import/prefer-default-export
export function getDataPointGroups() {
  return cosmosFetch(`permissions/data-point-groups`);
}
