export async function getBusinessCategories(fetch) {
  const response = await fetch('permissions/use-cases/business-categories');
  const result = await response.json();
  return result;
}

export async function optOutFromSale(user, ids, fetch) {
  await fetch(`users/${user}/opt-out-from-dpg-sale`, {
    method: 'POST',
    body: JSON.stringify(ids),
  });
}

export async function optInToSale(user, ids, fetch) {
  await fetch(`users/${user}/opt-in-to-dpg-sale`, {
    method: 'POST',
    body: JSON.stringify(ids),
  });
}
