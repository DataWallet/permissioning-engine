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

  async function toggle(useCase) {
    setCategory(
      R.evolve({
        useCases: {
          [useCase.id]: {
            fetching: R.T,
            optedIn: R.not,
          },
        },
      }),
    );
    setUseCasesInProgress(
      R.pipe(
        R.concat([useCase.id]),
        R.uniq,
      ),
    );
    if (useCase.optedIn) {
      await optOutFromUseCases(userId, [useCase.id], fetch);
    } else {
      await optInToUseCases(userId, [useCase.id], fetch);
    }
    await sleep(6000);
    setCategory(R.assocPath(['useCases', useCase.id, 'fetching'], false));
    setUseCasesInProgress(
      R.filter(
        R.pipe(
          R.equals(useCase.id),
          R.not,
        ),
      ),
    );
  }

  const fetcher = useCallback(id => getUseCaseCategory(id, userId, fetch), [
    userId,
    fetch,
  ]);
  const onFetch = useCallback(
    R.compose(
      setCategory,
      R.evolve({
        useCases: R.reduce((acc, val) => {
          const fetching = useCasesInProgress.includes(val.id);
          return R.assoc(
            val.id,
            {
              ...val,
              fetching,
              optedIn: fetching ? !val.optedIn : val.optedIn,
            },
            acc,
          );
        }, {}),
      }),
    ),
    [useCasesInProgress],
  );

  return {
    category,
    useCasesInProgress,
    toggle,
    ...useFetch(fetcher, onFetch),
  };
}

const UseCaseCategory = createContainer(useUseCaseCategory);

export default UseCaseCategory;
