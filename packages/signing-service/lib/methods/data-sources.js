// eslint-disable-next-line import/prefer-default-export
export function getDataSources(cosmosFetch) {
  return cosmosFetch(`permissions/data-sources`);
}
