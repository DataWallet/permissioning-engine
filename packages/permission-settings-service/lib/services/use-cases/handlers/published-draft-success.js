import * as R from 'ramda';
import {PublishedDraftSuccess} from '@datawallet/bus-stop/lib/messages/draft';
import {PRECONDITION_FAILED} from '@datawallet/bus-stop/lib/errors';
import {withTransaction} from '@datawallet/common/node/postgres/query';
import {create as createCategory} from '../models/category';
import {
  create as createDataPointGroup,
  addToUseCase as addDataPointGroupToUseCase,
} from '../models/data-point-group';
import {create as createUseCase} from '../models/use-case';
import {create as createVersion} from '../models/version';
import {
  create as createDataSource,
  addToDataPointGroup as addDataSourceToDataPointGroup,
} from '../models/data-source';
import {
  create as createBusinessCategory,
  addToDataPointGroup as addBusinessCategoryToDataPointGroup,
} from '../models/business-category';
import {createIfNotExists as createCompanyIfNotExists} from '../models/company';

const extractNestedIds = (path, data) =>
  R.map(item => {
    if (typeof item === 'string') {
      return item;
    }
    return R.pick('id', item);
  }, R.path(path, data));

const useCasesToUseCaseIdsXDataPointGroupIds = R.chain(useCase =>
  R.xprod([useCase.id], extractNestedIds(['dataPointGroups'], useCase)),
);

const dataPointGroupsToDataPointGroupIdsXDataSourceIds = R.chain(
  dataPointGroup =>
    R.xprod(
      [dataPointGroup.id],
      extractNestedIds(['dataSources'], dataPointGroup),
    ),
);

const dataPointGroupsToDataPointGroupIdsXBusinessCategories = R.chain(
  dataPointGroup =>
    R.xprod([dataPointGroup.id], dataPointGroup.businessCategories),
);

const byPublicId = R.pipe(R.groupBy(R.prop('publicId')), R.map(R.head));

async function addVersionFromDraft(draft, tx) {
  const {companyId} = draft;

  await createCompanyIfNotExists(companyId, tx);
  const {id: versionId} = await createVersion({companyId}, tx);

  const dataPointGroups = byPublicId(
    await Promise.all(
      draft.dataPointGroups.map((d, i) =>
        createDataPointGroup(
          {
            publicId: d.id,
            versionId,
            name: d.name,
            ccpaPITag: d.ccpaPITag,
            requiredMessage: d.requiredMessage,
            buyers: d.buyers,
            shares: d.shares,
            externalId: d.externalId,
            description: d.description,
            displayOrder: i,
          },
          tx,
        ),
      ),
    ),
  );

  const businessCategories = byPublicId(
    await Promise.all(
      draft.businessCategories.map((bc, i) =>
        createBusinessCategory(
          {
            publicId: bc.id,
            versionId,
            name: bc.title,
            description: bc.description,
            displayOrder: i,
          },
          tx,
        ),
      ),
    ),
  );

  const businessCategoriesDataPointGroupsJoinTableEntries = R.pipe(
    dataPointGroupsToDataPointGroupIdsXBusinessCategories,
    R.map(
      ([
        dataPointGroupPublicId,
        {id: businessCateogoryPublicId, categoryType},
      ]) => ({
        dataPointGroupId: dataPointGroups[dataPointGroupPublicId].id,
        businessCategoryId: businessCategories[businessCateogoryPublicId].id,
        businessCategoryType: categoryType,
      }),
    ),
  )(draft.dataPointGroups);

  await Promise.all(
    businessCategoriesDataPointGroupsJoinTableEntries.map(e =>
      addBusinessCategoryToDataPointGroup(e, tx),
    ),
  );

  const dataSources = byPublicId(
    await Promise.all(
      draft.dataSources.map((d, i) =>
        createDataSource(
          {
            publicId: d.id,
            versionId,
            name: d.name,
            description: d.description,
            displayOrder: i,
          },
          tx,
        ),
      ),
    ),
  );

  const dataPointGroupsDataSourcesJoinTableEntries = R.pipe(
    dataPointGroupsToDataPointGroupIdsXDataSourceIds,
    R.map(([dataPointGroupPublicId, dataSourcePublicId]) => ({
      dataPointGroupId: dataPointGroups[dataPointGroupPublicId].id,
      dataSourceId: dataSources[dataSourcePublicId].id,
    })),
  )(draft.dataPointGroups);

  await Promise.all(
    dataPointGroupsDataSourcesJoinTableEntries.map(e =>
      addDataSourceToDataPointGroup(e, tx),
    ),
  );

  const categories = byPublicId(
    await Promise.all(
      draft.categories.map((c, i) =>
        createCategory(
          {
            publicId: c.id,
            versionId,
            name: c.name,
            description: c.description,
            displayOrder: i,
          },
          tx,
        ),
      ),
    ),
  );

  const useCaseEntries = R.map(uc => {
    const categoryFromDraft = R.find(
      R.propEq('id', uc.useCaseCategoryId),
      draft.categories,
    );

    const displayOrder = R.findIndex(
      R.equals(uc.id),
      categoryFromDraft.useCasesDisplayOrder,
    );

    return {
      publicId: uc.id,
      versionId,
      categoryId: categories[uc.useCaseCategoryId].id,
      name: uc.name,
      shortDescription: uc.shortDescription,
      longDescription: uc.longDescription,
      defaultSetting: uc.optInByDefault,
      warningMessage: uc.warningMessage,
      requiredMessage: uc.requiredMessage,
      displayOrder,
    };
  })(draft.useCases);

  const useCases = byPublicId(
    await Promise.all(useCaseEntries.map(uc => createUseCase(uc, tx))),
  );

  const dataPointGroupsUseCasesJoinTableEntries = R.pipe(
    useCasesToUseCaseIdsXDataPointGroupIds,
    R.map(([useCasePublicId, dataPointGroupPublicId]) => ({
      useCaseId: useCases[useCasePublicId].id,
      dataPointGroupId: dataPointGroups[dataPointGroupPublicId].id,
    })),
  )(draft.useCases);

  await Promise.all(
    dataPointGroupsUseCasesJoinTableEntries.map(e =>
      addDataPointGroupToUseCase(e, tx),
    ),
  );
}

export default async function handlePublishedDraftSuccess(
  message,
  {accept, reject},
  {log},
) {
  console.log(JSON.stringify(message, null, 2));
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

  const {draft} = PublishedDraftSuccess.parse(message);

  await withTransaction(async tx => {
    await addVersionFromDraft(draft, tx);
  });

  accept();
}
