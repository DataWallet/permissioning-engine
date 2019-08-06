export async function getOptedOutUseCases(user) {
  const response = await fetch(
    `http://127.0.0.1:5000/users/${user}/opted-out-use-cases`,
  );
  const result = await response.json();
  return result;
}

export async function getUseCaseCategory(useCaseCategoryId) {
  const user = 'patricio';
  const [category, optedOutUseCaseIds] = await Promise.all([
    fetch(
      `http://127.0.0.1:5000/permissions/categories/${useCaseCategoryId}`,
    ).then(res => res.json()),
    getOptedOutUseCases(user),
  ]);

  category.useCases.forEach(useCase => {
    // eslint-disable-next-line no-param-reassign
    useCase.optedIn = !optedOutUseCaseIds.find(id => id === useCase.id);
  });

  return category;
}

export async function getUseCaseCategories() {
  const response = await fetch('http://127.0.0.1:5000/permissions/categories');
  const result = await response.json();
  return result;
}

export async function addOptedOutUseCaseToUser(user, useCaseId) {
  await fetch(`http://127.0.0.1:5000/users/${user}/opted-out-use-cases`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({useCaseId}),
  });
}

export async function removeOptedOutUseCaseFromUser(user, useCaseId) {
  await fetch(
    `http://127.0.0.1:5000/users/${user}/opted-out-use-cases/${useCaseId}`,
    {method: 'DELETE'},
  );
}

export async function getRequests(userId) {
  const response = await fetch(
    `http://127.0.0.1:5000/users/${userId}/data-point-requests`,
  );
  const result = await response.json();
  return result;
}
