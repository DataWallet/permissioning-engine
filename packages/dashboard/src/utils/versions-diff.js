import * as R from 'ramda';

export function itemsDiff({prevItems, items}) {
  const diff = [];
  prevItems.map(({id, title, description}) => {
    const currentItem = items[id];
    if (currentItem) {
      const edited =
        title !== currentItem.title || description !== currentItem.description;
      if (edited) {
        diff.push({
          type: 'EDIT',
          title: currentItem.title,
          description: currentItem.description,
          prevTitle: title,
          prevDescription: description,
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
  const prevUseCaseWithoutDPG = R.omit(['dataPointsGroup'], prevUseCase);
  const keys = R.keys(prevUseCaseWithoutDPG);
  let edited = R.any(k => prevUseCaseWithoutDPG[k] !== useCase[k], keys);

  const prevDPGIds = prevUseCase.dataPointsGroup.map(dpg => Number(dpg.id));
  const DPGIds = useCase.dataPointsGroup.map(dpg => Number(dpg.id));

  edited =
    edited ||
    prevDPGIds.length !== DPGIds.length ||
    R.difference(prevDPGIds, DPGIds).length > 0;

  return edited;
}

export function useCaseDiff({prevUseCases, useCases}) {
  const diff = [];
  prevUseCases.map(prevUseCase => {
    const useCase = useCases[prevUseCase.id];
    if (useCase) {
      const edited = isUseCaseEdited({prevUseCase, useCase});
      if (edited) {
        diff.push({
          type: 'EDIT',
          edit: useCase,
          original: prevUseCase,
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
    R.keys(useCases).map(k => Number(k)),
    R.map(c => c.id, prevUseCases),
  );

  const addedUseCases = addedUseCasesIds.map(c => ({
    type: 'ADDED',
    original: useCases[c],
    edit: useCases[c],
  }));

  return diff.concat(addedUseCases);
}
