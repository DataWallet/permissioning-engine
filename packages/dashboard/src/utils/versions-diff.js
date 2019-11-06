import * as R from 'ramda';

export function itemsDiff({
  prevItems,
  items,
  prevDataDisplayOrder,
  dataDisplayOrder,
}) {
  const diff = [];
  prevItems.map(({id, title, description}) => {
    const currentItem = items[id];
    if (currentItem) {
      const edited =
        title !== currentItem.title || description !== currentItem.description;
      const displayOrderEdited = () => {
        const prevIndex = prevDataDisplayOrder.indexOf(id);
        const currentIndex = dataDisplayOrder.indexOf(currentItem.id);
        if (prevIndex !== currentIndex) {
          return [prevIndex + 1, currentIndex + 1];
        }
        return [];
      };
      const displayOrderIndex = displayOrderEdited();
      if (edited || displayOrderIndex.length > 0) {
        diff.push({
          type: 'EDIT',
          title: currentItem.title,
          description: currentItem.description,
          prevTitle: title,
          prevDescription: description,
          displayOrderIndex,
          id,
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
  });

  const addedItemIds = R.difference(R.keys(items), R.map(c => c.id, prevItems));

  const addedItems = addedItemIds.map(c => ({type: 'ADDED', ...items[c]}));

  return diff.concat(addedItems);
}

function isUseCaseEdited({prevUseCase, useCase}) {
  const prevUseCaseWithoutDPG = R.omit(['dataPointGroups'], prevUseCase);
  const keys = R.keys(prevUseCaseWithoutDPG);
  let edited = R.any(k => prevUseCaseWithoutDPG[k] !== useCase[k], keys);

  const prevDPGIds = prevUseCase.dataPointGroups.map(dpg => dpg.id);
  const DPGIds = useCase.dataPointGroups.map(dpg => dpg.id);

  edited =
    edited ||
    prevDPGIds.length !== DPGIds.length ||
    R.difference(prevDPGIds, DPGIds).length > 0;

  return edited;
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
      const edited = isUseCaseEdited({prevUseCase, useCase});
      const displayOrderEdited = () => {
        if (!prevCategory) {
          return [];
        }
        const prevIndex = prevCategory.useCasesDisplayOrder.indexOf(
          prevUseCase.id,
        );
        const currentIndex = currentCategory.useCasesDisplayOrder.indexOf(
          prevUseCase.id,
        );
        if (prevIndex !== currentIndex) {
          return [prevIndex + 1, currentIndex + 1];
        }
        return [];
      };
      const displayOrderIndex = displayOrderEdited();
      if (edited || displayOrderIndex.length > 0) {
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
