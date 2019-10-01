// eslint-disable-next-line import/prefer-default-export
export async function getDataPointGroups(fetch) {
  const response = await fetch('permissions/data-point-groups');
  const result = await response.json();
  return result;
}
