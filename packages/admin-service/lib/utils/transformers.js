/* eslint-disable import/prefer-default-export */
import {pick} from 'ramda';

const cosmosUseCaseCategory = ({
  id,
  title,
  description,
  useCasesDisplayOrder,
}) => ({
  id,
  description,
  useCasesDisplayOrder,
  name: title,
});

const cosmosUseCase = ({
  id,
  title,
  shortDescription,
  longDescription,
  optInByDefault,
  warningMessage,
  requiredMessage,
  useCaseCategoryId,
  dataPointGroups,
}) => ({
  id,
  shortDescription,
  longDescription,
  optInByDefault,
  warningMessage,
  requiredMessage,
  useCaseCategoryId,
  dataPointGroups,
  name: title,
});

const cosmosDataSource = ({id, title, description}) => ({
  id,
  description,
  name: title,
});

const cosmosDataPointGroups = ({
  id,
  title,
  description,
  externalId,
  ccpaPITag,
  dataSources,
}) => ({
  id,
  description,
  externalId,
  ccpaPITag,
  dataSources,
  name: title,
});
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
    categories: json.categories.map(cosmosUseCaseCategory),
    useCases: json.useCases.map(cosmosUseCase),
    dataSources: json.dataSources.map(cosmosDataSource),
    dataPointGroups: json.dataPointGroups.map(cosmosDataPointGroups),
    dataDisplayOrder: pick(cosmosDataDisplayOrder, displayOrder),
    personalization: json.personalization,
    settings: json.settings,
    draftId: draft.id,
    companyId: draft.companyId,
    userId: draft.userId,
  };
}
