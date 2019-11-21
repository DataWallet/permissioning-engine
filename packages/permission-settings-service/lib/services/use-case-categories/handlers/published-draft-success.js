import * as R from 'ramda';
import {PublishedDraftSuccess} from '@datawallet/bus-stop/lib/messages/draft';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';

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
  const report = PublishedDraftSuccess.validate(message);
  if (report.hasErrors) {
    const errorMessage = `Invalid PublishedDraftSuccess message: ${report.toString()}`;
    log.error(new Error(errorMessage));
    reject({
      condition: PRECONDITION_FAILED,
      description: errorMessage,
    });
    return;
  }

  const draft = PublishedDraftSuccess.parse(message);
  const {companyId} = draft;

  console.log({cat: draft.categories});
  const mapping = categoryIdsToUseCaseIdsMapping(draft.useCases);
  const byId = categoriesById(draft.categories);
  console.log({byId});

  const dtos = mappingToCatogryDtos(mapping, byId);
  console.log({dtos});
  try {
    await repository.deleteAll(companyId);
    console.log('before', {companyId, dtos});
    await storeDtos(
      dtos.map(dto => ({
        ...dto,
        companyId,
      })),
      repository.create,
    );
    console.log('after', {companyId, dtos});
  } catch (e) {
    log.error(e);
    return;
  }

  accept();
}
