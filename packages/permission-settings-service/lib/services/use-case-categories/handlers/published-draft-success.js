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
  Promise.all(R.map(dto => setCategory(dto), dtos));

export default async function handleUpdateUseCaseCategories(
  message,
  {accept, reject},
  {log, repository},
) {
  const draft = PublishedDraftSuccess.parse(message);
  const {companyId} = draft;

  const mapping = categoryIdsToUseCaseIdsMapping(draft.useCases);
  const byId = categoriesById(draft.categories);

  const dtos = mappingToCatogryDtos(mapping, byId);
  console.log(dtos);
  try {
    await repository.deleteAll(companyId);
    await storeDtos(
      dtos.map(dto => ({
        ...dto,
        companyId,
      })),
      repository.create,
    );
    accept();
  } catch (e) {
    log.error(e);
    reject();
  }
}
