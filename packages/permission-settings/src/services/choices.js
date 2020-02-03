export async function getUserChoices(user, fetch) {
  const response = await fetch(`choices/${user}`);
  const result = await response.json();
  return result;
}

export async function optOutFromUseCases(user, useCaseIds, fetch) {
  await fetch(`choices/${user}/opt-out-from-use-cases`, {
    method: 'POST',
    body: JSON.stringify(useCaseIds),
  });
}

export async function optInToUseCases(user, useCaseIds, fetch) {
  await fetch(`choices/${user}/opt-in-to-use-cases`, {
    method: 'POST',
    body: JSON.stringify(useCaseIds),
  });
}

export async function optOutFromSale(user, ids, fetch) {
  await fetch(`choices/${user}/opt-out-from-dpg-sale`, {
    method: 'POST',
    body: JSON.stringify(ids),
  });
}

export async function optInToSale(user, ids, fetch) {
  await fetch(`choices/${user}/opt-in-to-dpg-sale`, {
    method: 'POST',
    body: JSON.stringify(ids),
  });
}
