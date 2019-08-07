import fetch from './fetch';

export async function getOptedOutUseCases(user) {
  const response = await fetch(`users/${user}/opted-out-use-cases`);
  const result = await response.json();
  return result;
}

export async function getUseCaseCategory(useCaseCategoryId) {
  const user = 'patricio';
  const [category, optedOutUseCaseIds] = await Promise.all([
    fetch(`permissions/categories/${useCaseCategoryId}`).then(res =>
      res.json(),
    ),
    getOptedOutUseCases(user),
  ]);

  category.useCases.forEach(useCase => {
    // eslint-disable-next-line no-param-reassign
    useCase.optedIn = !optedOutUseCaseIds.find(id => id === useCase.id);
  });

  return category;
}

export async function getUseCaseCategories() {
  const response = await fetch('permissions/categories');
  const result = await response.json();
  return result;
}

export async function addOptedOutUseCaseToUser(user, useCaseId) {
  await fetch(`users/${user}/opted-out-use-cases`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({useCaseId}),
  });
}

export async function removeOptedOutUseCaseFromUser(user, useCaseId) {
  await fetch(`users/${user}/opted-out-use-cases/${useCaseId}`, {
    method: 'DELETE',
  });
}

const url = 'http://127.0.0.1:5000';
export const getActivity = userId =>
  fetch(`${url}/users/${userId}/activity`).then(x => x.json());
