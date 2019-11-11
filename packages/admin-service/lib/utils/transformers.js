/* eslint-disable import/prefer-default-export */
import {pick} from 'ramda';

const cosmosUseCaseCategory = [
  'id',
  'name',
  'description',
  'useCasesDisplayOrder',
];
const cosmosUseCase = [
  'id',
  'name',
  ' shortDescription',
  ' longDescription',
  ' optInByDefault',
  ' warningMessage',
  ' requiredMessage',
  ' useCaseCategoryId',
  ' dataPointGroups',
];
const cosmosDataSource = ['id', 'name', 'description'];
const cosmosDataPointGroups = [
  'id',
  'name',
  'description',
  'dataObjectId',
  'dataSources',
];
const cosmosDataDisplayOrder = [
  'useCaseCategories',
  'dataSources',
  'dataPointGroups',
];

/**
 * @param {import('../models/draft').Draft} draft
 * @param {import('../models/data-display-order').DataDisplayOrder} displayOrder
 */
export function draftTransformer(draft, displayOrder) {
  const {draftJson: json} = draft;

  return {
    categories: json.categories.map(c => pick(cosmosUseCaseCategory, c)),
    useCases: json.useCases.map(uc => pick(cosmosUseCase, uc)),
    dataSources: json.dataSources.map(ds => pick(cosmosDataSource, ds)),
    dataDisplayOrder: pick(cosmosDataDisplayOrder, displayOrder),
    dataPointGroups: json.dataPointGroups.map(dpg =>
      pick(cosmosDataPointGroups, dpg),
    ),
  };
}
