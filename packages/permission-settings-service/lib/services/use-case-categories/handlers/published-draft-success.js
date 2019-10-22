import * as R from 'ramda';
import {PublishedDraftSuccess} from '@datawallet/bus-stop/lib/messages/draft';

export const categoryIdsToUseCaseIdsMapping = R.pipe(
  R.map(R.pick(['id', 'useCaseCategoryId'])),
  R.groupBy(R.prop('useCaseCategoryId')),
  R.map(R.map(R.prop('id'))),
);

export const categoriesById = R.pipe(
  R.groupBy(R.prop('id')),
  R.map(R.head),
);

export const mappingToCatogryDtos = (mapping, categories) =>
  R.pipe(
    R.toPairs,
    R.map(([id, useCaseIds]) => ({
      ...categories[id],
      id,
      useCaseIds,
    })),
  )(mapping);

export const storeDtos = (dtos, setCategory) =>
  Promise.all(R.map(dto => setCategory(dto.id, R.dissoc('id', dto)), dtos));

export default async function handleUpdateUseCaseCategories(
  message,
  {accept, reject},
  {repository},
) {
  const draft = PublishedDraftSuccess.parse(message);

  const mapping = categoryIdsToUseCaseIdsMapping(draft.useCases);
  const byId = categoriesById(draft.categories);

  const dtos = mappingToCatogryDtos(mapping, byId);

  try {
    await repository.deleteCategories();
    await storeDtos(dtos, repository.setCategory);
    accept();
  } catch (e) {
    // TODO error handling
    reject();
  }
}
