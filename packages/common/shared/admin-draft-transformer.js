import {pick, map} from 'ramda';

const safeMapNestedItems = map(
  /**
   * @param {string|{id: string}} item
   */
  item => {
    if (typeof item === 'string') {
      return item;
    }
    return item.id;
  },
);

const cosmosUseCaseCategory = ({
  id,
  title,
  name,
  description,
  useCasesDisplayOrder,
}) => ({
  id,
  description,
  useCasesDisplayOrder,
  name: title || name,
});

const cosmosUseCase = ({
  id,
  title,
  name,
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
  dataPointGroups: safeMapNestedItems(dataPointGroups),
  name: title || name,
});

const cosmosDataSource = ({id, title, name, description}) => ({
  id,
  description,
  name: title || name,
});

const cosmosDataPointGroups = ({
  id,
  title,
  name,
  description,
  externalId,
  ccpaPITag,
  requiredMessage,
  buyers,
  shares,
  dataSources,
  businessCategories,
}) => ({
  id,
  description,
  externalId,
  ccpaPITag,
  requiredMessage,
  buyers,
  shares,
  dataSources: safeMapNestedItems(dataSources),
  businessCategories: safeMapNestedItems(businessCategories),
  name: title || name,
});
const cosmosDataDisplayOrder = [
  'useCaseCategories',
  'dataSources',
  'dataPointGroups',
];

/**
 * @param {import('../../admin-service/lib/models/draft').Draft} draft
 * @param {import('../../admin-service/lib/models/data-display-order').DataDisplayOrder} displayOrder
 */
export default function draftTransformer(draft, displayOrder) {
  const {draftJson: json} = draft;

  return {
    categories: json.categories.map(cosmosUseCaseCategory),
    useCases: json.useCases.map(cosmosUseCase),
    dataSources: json.dataSources.map(cosmosDataSource),
    businessCategories: json.businessCategories,
    dataPointGroups: json.dataPointGroups.map(cosmosDataPointGroups),
    dataDisplayOrder: pick(cosmosDataDisplayOrder, displayOrder),
    personalization: json.personalization,
    settings: json.settings,
    draftId: draft.id,
    companyId: draft.companyId,
    userId: draft.userId,
  };
}
