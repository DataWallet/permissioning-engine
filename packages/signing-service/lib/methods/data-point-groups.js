// eslint-disable-next-line import/prefer-default-export
export function getDataPointGroups(cosmosFetch) {
  return cosmosFetch('permissions/data-point-groups');
}
