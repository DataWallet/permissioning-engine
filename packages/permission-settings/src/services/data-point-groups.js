import fetch from './fetch';

// eslint-disable-next-line import/prefer-default-export
export async function getDataPointGroups() {
  const response = await fetch('permissions/data-point-groups');
  const result = await response.json();
  return result;
}
