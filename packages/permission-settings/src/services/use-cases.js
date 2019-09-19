import * as R from 'ramda';
import fetch from './fetch';

export async function getUserChoices(user) {
  const response = await fetch(`users/${user}/choices`);
  const result = await response.json();
  return result;
}

export async function getUseCaseCategoryActivity(userId, useCaseId) {
  const response = await fetch(
    `users/${userId}/activity/category/${useCaseId}`,
  );
  return response.json();
}

const findByUseCaseId = id => R.find(R.propEq('useCaseId', id));
export async function getUseCaseCategory(useCaseCategoryId, userId) {
  const [
    {useCases, ...category},
    choices,
    categoryActivity,
  ] = await Promise.all([
    fetch(`permissions/categories/${useCaseCategoryId}`).then(res =>
      res.json(),
    ),
    getUserChoices(userId),
    getUseCaseCategoryActivity(userId, useCaseCategoryId),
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
          findByUseCaseId(useCase.id)(categoryActivity),
        ),
      }),
    ),
  });
  return enhancedCategory;
}

export async function getUseCaseCategories() {
  const response = await fetch('permissions/categories');
  const result = await response.json();
  return result;
}

export async function optOutFromUseCases(user, useCaseIds) {
  await fetch(`users/${user}/opt-out-from-use-cases`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(useCaseIds),
  });
}

export async function optInToUseCases(user, useCaseIds) {
  await fetch(`users/${user}/opt-in-to-use-cases`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(useCaseIds),
  });
}

export async function getAllUseCases() {
  const {useCases} = await fetch(`permissions/use-cases`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  }).then(res => res.json());
  return useCases;
}
