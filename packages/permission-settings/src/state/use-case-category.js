import {useState} from 'react';
import * as R from 'ramda';
import {createContainer} from 'unstated-next';
import {DUMMY_USER} from '@datawallet/constants/cosmos';

import {
  getUseCaseCategory,
  addOptedOutUseCasesToUser,
  removeOptedOutUseCaseFromUser,
} from '../services/use-cases';
import useFetch from '../utils/use-fetch';

export function useUseCaseCategory() {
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
        await addOptedOutUseCasesToUser(DUMMY_USER.id, [useCase.id]);
      } else {
        await removeOptedOutUseCaseFromUser(DUMMY_USER.id, useCase.id);
      }
      setCategory(R.assocPath(['useCases', useCase.id, 'fetching'], false));
    },
    ...useFetch(
      id => getUseCaseCategory(id),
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
