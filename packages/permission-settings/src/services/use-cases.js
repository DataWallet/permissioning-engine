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

const findByUseCaseId = (id, path = []) =>
  R.find(R.pathEq([...path, 'useCaseId'], id));

export async function getUseCaseCategory(useCaseCategoryId, userId, fetch) {
  const [
    {useCases, ...category},
    choices,
    categoryActivity,
  ] = await Promise.all([
    fetch(`permissions/categories/${useCaseCategoryId}`).then(res =>
      res.json(),
    ),
    getUserChoices(userId, fetch),
    getUseCaseCategoryActivity(userId, useCaseCategoryId, fetch),
  ]);

  const enhancedCategory = R.merge(category, {
    useCases: useCases.map(useCase =>
      R.mergeRight(useCase, {
        optedIn: R.pipe(
          findByUseCaseId(useCase.id),
          R.prop('optedIn'),
          R.defaultTo(useCase.optInByDefault),
        )(choices),
        activity: R.defaultTo(
          {},
          findByUseCaseId(useCase.id, ['payload'])(categoryActivity),
        ),
      }),
    ),
  });
  return enhancedCategory;
}

export async function getUseCaseCategories(fetch) {
  const response = await fetch('permissions/categories');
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
  const {useCases} = await fetch(`permissions/use-cases`, {
    method: 'GET',
  }).then(res => res.json());
  return useCases;
}
