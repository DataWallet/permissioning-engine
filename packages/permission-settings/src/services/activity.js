import * as R from 'ramda';
import fetch from './fetch';
import {getUseCaseCategories} from './use-cases';

// eslint-disable-next-line import/prefer-default-export
export async function getActivity(userId) {
  const categories = await getUseCaseCategories();
  const response = await fetch(`users/${userId}/activity`);
  const result = await response.json();
  return R.map(
    R.ifElse(
      R.prop('useCaseId'),
      activity => ({
        ...activity,
        useCaseCategoryId: (
          categories.find(c =>
            c.useCaseIds.find(id => id === activity.useCaseId),
          ) || {}
        ).id,
      }),
      R.identity(),
    ),
  )(result);
}
