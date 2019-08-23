import * as R from 'ramda';
import {DUMMY_USER} from '@datawallet/constants/cosmos';
import fetch from './fetch';

export async function getOptedOutUseCases(user) {
  const response = await fetch(`users/${user}/opted-out-use-cases`);
  const result = await response.json();
  return result;
}

export async function getUseCaseCategoryActivity(userId, useCaseId) {
  const response = await fetch(
    `users/${userId}/activity/category/${useCaseId}`,
  );
  return response.json();
}

export async function getUseCaseCategory(useCaseCategoryId) {
  const [category, optedOutUseCaseIds, categoryActivity] = await Promise.all([
    fetch(`permissions/categories/${useCaseCategoryId}`).then(res =>
      res.json(),
    ),
    getOptedOutUseCases(DUMMY_USER.id),
    getUseCaseCategoryActivity(DUMMY_USER.id, useCaseCategoryId).then(
      R.compose(
        R.map(R.head),
        R.groupBy(R.prop('useCaseId')),
      ),
    ),
  ]);

  category.useCases.forEach(useCase => {
    // eslint-disable-next-line no-param-reassign
    useCase.optedIn = !optedOutUseCaseIds.find(id => id === useCase.id);
    // eslint-disable-next-line no-param-reassign
    useCase.activity = categoryActivity[useCase.id] || {};
  });

  return category;
}

export async function getUseCaseCategories() {
  const response = await fetch('permissions/categories');
  const result = await response.json();
  return result;
}

export async function addOptedOutUseCasesToUser(user, useCaseIds) {
  await fetch(`users/${user}/opted-out-use-cases`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(useCaseIds),
  });
}

export async function removeOptedOutUseCaseFromUser(user, useCaseId) {
  await fetch(`users/${user}/opted-out-use-cases/${useCaseId}`, {
    method: 'DELETE',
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
