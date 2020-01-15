import * as R from 'ramda';

const displayOrderEdited = ({id, prevDataDisplayOrder, dataDisplayOrder}) => {
  if (!prevDataDisplayOrder || !dataDisplayOrder) {
    return [];
  }
  const prevIndex = prevDataDisplayOrder.indexOf(id);
  const currentIndex = dataDisplayOrder.indexOf(id);
  if (prevIndex !== currentIndex) {
    return [prevIndex + 1, currentIndex + 1];
  }
  return [];
};

export function itemsDiff({
  prevItems,
  items,
  prevDataDisplayOrder,
  dataDisplayOrder,
  nestedListKeys = null,
}) {
  const diff = [];
  prevItems.map(
    ({
      id,
      title,
      description,
      ccpaPITag,
      externalId,
      requiredMessage,
      buyers,
      shares,
      ...prevItem
    }) => {
      const currentItem = items[id];
      if (currentItem) {
        let edited =
          title !== currentItem.title ||
          description !== currentItem.description ||
          ccpaPITag !== currentItem.ccpaPITag ||
          requiredMessage !== currentItem.requiredMessage ||
          externalId !== currentItem.externalId;
        if (currentItem.buyers || currentItem.shares) {
          edited =
            edited ||
            R.difference(currentItem.buyers, buyers || []).length > 0 ||
            R.difference(currentItem.shares, shares || []).length > 0;
        }

        const displayOrderIndex = displayOrderEdited({
          currentId: currentItem.id,
          prevDataDisplayOrder,
          dataDisplayOrder,
          id,
        });

        let prevNestedList = [];
        let nestedList = [];
        let nestedListDiff = {};

        if (nestedListKeys) {
          nestedListKeys.map(key => {
            prevNestedList = R.pluck('id', prevItem[key] || []);
            nestedList = R.pluck('id', currentItem[key] || []);
            nestedListDiff = {
              [key]: {
                [`prev${key.charAt(0).toUpperCase()}${key.substr(
                  1,
                )}`]: prevNestedList,
                [key]: nestedList,
              },
            };
            return undefined;
          });
        }

        const hasChangedDataSources =
          nestedListDiff.dataSources &&
          (prevNestedList.length !== nestedList.length ||
            R.difference(prevNestedList, nestedList).length > 0);
        const hasChangedBusinessCategories =
          nestedListDiff.businessCategories &&
          (prevNestedList.length !== nestedList.length ||
            R.difference(prevNestedList, nestedList).length > 0);

        if (
          edited ||
          displayOrderIndex.length > 0 ||
          hasChangedDataSources ||
          hasChangedBusinessCategories
        ) {
          diff.push({
            type: 'EDIT',
            title: currentItem.title,
            description: currentItem.description,
            prevTitle: title,
            prevDescription: description,
            ccpaPITag: currentItem.ccpaPITag,
            externalId: currentItem.externalId,
            requiredMessage: currentItem.requiredMessage,
            prevCcpaPITag: ccpaPITag,
            prevExternalId: externalId,
            prevRequiredMessage: requiredMessage,
            buyers: currentItem.buyers,
            shares: currentItem.shares,
            prevBuyers: buyers,
            prevShares: shares,
            displayOrderIndex,
            id,
            ...nestedListDiff,
          });
        }
      } else {
        diff.push({
          type: 'DELETE',
          title,
          description,
          id,
        });
      }
      return undefined;
    },
  );

  const addedItemIds = R.difference(
    R.keys(items),
    R.map(c => c.id, prevItems),
  );

  const addedItems = addedItemIds.map(c => ({
    type: 'ADDED',
    ...items[c],
    prevBuyers: [],
    prevShares: [],
  }));

  return diff.concat(addedItems);
}

function isUseCaseEdited({
  prevUseCase,
  useCase,
  prevDataDisplayOrder,
  dataDisplayOrder,
}) {
  const prevUseCaseWithoutDPG = R.omit(['dataPointGroups'], prevUseCase);
  const keys = R.keys(prevUseCaseWithoutDPG);
  let edited = R.any(k => prevUseCaseWithoutDPG[k] !== useCase[k], keys);

  const prevDPGIds = prevUseCase.dataPointGroups.map(dpg => dpg.id);
  const DPGIds = useCase.dataPointGroups.map(dpg => dpg.id);

  const displayOrderIndex = displayOrderEdited({
    id: prevUseCase.id,
    prevDataDisplayOrder,
    dataDisplayOrder,
  });

  edited =
    edited ||
    prevDPGIds.length !== DPGIds.length ||
    R.difference(prevDPGIds, DPGIds).length > 0 ||
    displayOrderIndex.length > 0;

  return {edited, displayOrderIndex};
}

export function useCaseDiff({
  prevUseCases,
  useCases,
  useCaseCategories,
  prevUseCaseCategories,
}) {
  const diff = [];
  prevUseCases.map(prevUseCase => {
    const useCase = useCases[prevUseCase.id];
    if (useCase) {
      const currentCategory = useCaseCategories[useCase.useCaseCategoryId];
      const prevCategory = prevUseCaseCategories.find(
        c => c.id === useCase.useCaseCategoryId,
      );
      const {edited, displayOrderIndex} = isUseCaseEdited({
        prevUseCase,
        useCase,
        prevDataDisplayOrder: prevCategory.useCasesDisplayOrder,
        dataDisplayOrder: currentCategory.useCasesDisplayOrder,
      });
      if (edited || displayOrderIndex[0] !== displayOrderIndex[1]) {
        diff.push({
          type: 'EDIT',
          edit: useCase,
          original: prevUseCase,
          displayOrderIndex,
        });
      }
    } else {
      diff.push({
        type: 'DELETE',
        original: prevUseCase,
        edit: prevUseCase,
      });
    }
    return undefined;
  });

  const addedUseCasesIds = R.difference(
    R.keys(useCases),
    R.map(c => c.id, prevUseCases),
  );

  const addedUseCases = addedUseCasesIds.map(c => ({
    type: 'ADDED',
    original: useCases[c],
    edit: useCases[c],
  }));

  return diff.concat(addedUseCases);
}

export function objectDiff({prevObject, object}) {
  if (!R.equals(prevObject, object)) {
    return {
      type: 'EDITED',
      original: prevObject,
      edit: object,
    };
  }
  return {};
}
