import * as R from 'ramda';

export async function getUserChoices(user, fetch) {
  const response = await fetch(`users/${user}/choices`);
  const result = await response.json();
  return result;
}

export async function getUseCaseCategoryActivity(userId, useCaseId, fetch) {
  const response = await fetch(
    `users/${userId}/activity/category/${useCaseId}`,
  );
  return response.json();
}

export async function getUseCaseCategory(useCaseCategoryId, userId, fetch) {
  // TODO re-add activity
  const category = await fetch(
    `permissions/use-cases/categories/${useCaseCategoryId}`,
  ).then(res => res.json());

  return R.evolve(
    {
      useCases: R.pipe(
        R.map(useCase =>
          R.mergeRight(useCase, {
            optedIn:
              useCase.isOptedIn === null
                ? useCase.defaultSetting
                : useCase.isOptedIn,
          }),
        ),
        R.sortBy(R.prop('displayOrder')),
      ),
    },
    category,
  );
}

export async function getUseCaseCategories(fetch) {
  const response = await fetch('permissions/use-cases/categories');
  const result = await response.json();
  return result;
}

export async function optOutFromUseCases(user, useCaseIds, fetch) {
  await fetch(`users/${user}/opt-out-from-use-cases`, {
    method: 'POST',
    body: JSON.stringify(useCaseIds),
  });
}

export async function optInToUseCases(user, useCaseIds, fetch) {
  await fetch(`users/${user}/opt-in-to-use-cases`, {
    method: 'POST',
    body: JSON.stringify(useCaseIds),
  });
}

export async function getAllUseCases(fetch) {
  const useCases = await fetch(`permissions/use-cases`, {
    method: 'GET',
  }).then(res => res.json());
  return useCases;
}
