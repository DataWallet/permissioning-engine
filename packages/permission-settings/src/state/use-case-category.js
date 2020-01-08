import {useState, useCallback} from 'react';
import * as R from 'ramda';
import {createContainer} from 'unstated-next';

import {
  getUseCaseCategory,
  optOutFromUseCases,
  optInToUseCases,
} from '../services/use-cases';
import {useUser} from './user';
import useFetch from '../utils/use-fetch';

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

export function useUseCaseCategory() {
  const {userId, fetch} = useUser();
  const [category, setCategory] = useState(null);
  const [useCasesInProgress, setUseCasesInProgress] = useState([]);

  const toggle = useCallback(
    async useCase => {
      setCategory(({useCases, ...oldCategory}) => ({
        ...oldCategory,
        useCases: useCases.map(x =>
          x.id === useCase.id ? {...x, fetching: true, optedIn: !x.optedIn} : x,
        ),
      }));

      setUseCasesInProgress(R.pipe(R.concat([useCase.id]), R.uniq));
      if (useCase.optedIn) {
        await optOutFromUseCases(
          userId,
          [{publicId: useCase.publicId, id: useCase.id}],
          fetch,
        );
      } else {
        await optInToUseCases(
          userId,
          [{publicId: useCase.publicId, id: useCase.id}],
          fetch,
        );
      }

      // a blockchain write takes roughly 6 seconds, because we
      // queue them we also need to queue our fetches to make sure
      // the txHash is there when we fetch.
      // We do the length + 1 because of the setState being async, on
      // the next call it will have the correct value.
      await sleep((useCasesInProgress.length + 1) * 6000);

      setCategory(({useCases, ...oldCategory}) => ({
        ...oldCategory,
        useCases: useCases.map(x =>
          x.id === useCase.id ? {...x, fetching: false} : x,
        ),
      }));
      setUseCasesInProgress(R.filter(R.pipe(R.equals(useCase.id), R.not)));
    },
    [fetch, userId, useCasesInProgress],
  );

  const fetcher = useCallback(id => getUseCaseCategory(id, userId, fetch), [
    userId,
    fetch,
  ]);
  const onFetch = useCallback(setCategory, [useCasesInProgress]);

  return {
    category,
    useCasesInProgress,
    toggle,
    ...useFetch(fetcher, onFetch),
  };
}

const UseCaseCategory = createContainer(useUseCaseCategory);

export default UseCaseCategory;
