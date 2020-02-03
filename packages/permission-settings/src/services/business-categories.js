// eslint-disable-next-line import/prefer-default-export
export async function getBusinessCategories(fetch) {
  const response = await fetch('business-categories');
  const result = await response.json();
  return result;
}
