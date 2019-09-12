import {useState, useCallback} from 'react';
import * as R from 'ramda';
import {createContainer} from 'unstated-next';

import {
  getUseCaseCategory,
  addOptedOutUseCasesToUser,
  removeOptedOutUseCaseFromUser,
} from '../services/use-cases';
import {useUser} from './user';
import useFetch from '../utils/use-fetch';

export function useUseCaseCategory() {
  const {userId} = useUser();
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
      await addOptedOutUseCasesToUser(userId, [useCase.id]);
    } else {
      await removeOptedOutUseCaseFromUser(userId, useCase.id);
    }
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

  const fetcher = useCallback(id => getUseCaseCategory(id, userId), [userId]);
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
