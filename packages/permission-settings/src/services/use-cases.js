import * as R from 'ramda';

export async function getUseCaseCategory(useCaseCategoryId, userId, fetch) {
  // TODO re-add activity
  const category = await fetch(
    `use-cases/categories/${useCaseCategoryId}`,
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
  const response = await fetch('use-cases/categories');
  const result = await response.json();
  return result;
}

export async function getAllUseCases(fetch) {
  const useCases = await fetch(`use-cases`, {
    method: 'GET',
  }).then(res => res.json());
  return useCases;
}
