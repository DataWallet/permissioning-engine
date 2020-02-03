import {useState, useCallback} from 'react';
import * as R from 'ramda';
import {createContainer} from 'unstated-next';

import {getUseCaseCategory} from '../services/use-cases';
import {optOutFromUseCases, optInToUseCases} from '../services/choices';
import {useUser} from './user';
import useFetch from '../utils/use-fetch';

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

export function useUseCaseCategory() {
  const {userId, fetch} = useUser();
  const [category, setCategory] = useState(null);
  const [useCasesInProgress, setUseCasesInProgress] = useState([]);

  const toggle = async useCase => {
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

    // a blockchain write takes roughly 6 seconds, we also have
    // a batch time in the signing service so any write can take
    // 6 seconds + BATCH_TIME, we go with 10 seconds here just to give
    // ourselves a buffer
    await sleep(10000);

    setCategory(({useCases, ...oldCategory}) => ({
      ...oldCategory,
      useCases: useCases.map(x =>
        x.id === useCase.id ? {...x, fetching: false} : x,
      ),
    }));
    setUseCasesInProgress(R.filter(R.pipe(R.equals(useCase.id), R.not)));
  };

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
