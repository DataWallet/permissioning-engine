import * as R from 'ramda';
import {getUseCaseCategories} from './use-cases';

// eslint-disable-next-line import/prefer-default-export
export async function getActivity(userId, fetch) {
  const [categories, activityRows] = await Promise.all([
    getUseCaseCategories(fetch),
    fetch(`users/${userId}/activity`).then(x => x.json()),
  ]);

  return R.map(
    R.ifElse(
      R.prop('useCasePublicId'),
      choiceActivity => {
        let useCase;
        const category = categories.find(c => {
          useCase = c.useCases.find(
            ({publicId}) => publicId === choiceActivity.useCasePublicId,
          );
          return useCase;
        });

        return {
          ...choiceActivity,
          useCaseCategoryId: R.prop('id', category),
          useCase: R.prop('name', useCase),
        };
      },
      R.identity(),
    ),
  )(activityRows);
}
