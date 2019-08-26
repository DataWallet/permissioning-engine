import {useState} from 'react';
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
  return {
    category,
    toggle: async useCase => {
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
      if (useCase.optedIn) {
        await addOptedOutUseCasesToUser(userId, [useCase.id]);
      } else {
        await removeOptedOutUseCaseFromUser(userId, useCase.id);
      }
      setCategory(R.assocPath(['useCases', useCase.id, 'fetching'], false));
    },
    ...useFetch(
      id => getUseCaseCategory(id, userId),
      R.compose(
        setCategory,
        R.evolve({
          useCases: R.reduce(
            (acc, val) => R.assoc(val.id, {...val, fetching: false}, acc),
            {},
          ),
        }),
      ),
    ),
  };
}

const UseCaseCategory = createContainer(useUseCaseCategory);

export default UseCaseCategory;
