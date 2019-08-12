import React, {useState, useEffect} from 'react';
import {Link} from 'react-router-dom';
import * as R from 'ramda';
import ManageDataDetails, {
  ManageDataDetailsPlaceholder,
} from '@datawallet/ui/screens/manage-data-details';
import Content from '@datawallet/ui/components/permissioning-app/content';
import {Box, Heading} from 'grommet';
import {createContainer} from 'unstated-next';
import {
  getUseCaseCategory,
  addOptedOutUseCaseToUser,
  removeOptedOutUseCaseFromUser,
} from '../services/use-cases';
import useFetch from '../utils/use-fetch';

function useUseCaseCategory() {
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
        await addOptedOutUseCaseToUser('patricio', useCase.id);
      } else {
        await removeOptedOutUseCaseFromUser('patricio', useCase.id);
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

function ManageDataDetailsDisplay({categoryId, useCaseId}) {
  const {
    category,
    fetching,
    error,
    fetch,
    toggle,
  } = UseCaseCategory.useContainer();
  useEffect(() => fetch(categoryId), [categoryId]);

  if (fetching || !category) {
    return <ManageDataDetailsPlaceholder />;
  }

  if (error) {
    return (
      <Content>
        <Link to="/data">Go back</Link>
        <Box alignContent="center" justify="center">
          <Heading textAlign="center">Uh oh.</Heading>
          {process.env.NODE_ENV && (
            <pre>
              {error.message}
              {error.stack}
            </pre>
          )}
        </Box>
      </Content>
    );
  }

  const {useCases, name, description} = category;
  return (
    <ManageDataDetails
      title={name}
      subtitle={description}
      useCases={Object.values(useCases)}
      highlightedUseCaseId={useCaseId}
      onToggle={toggle}
    />
  );
}

export default function ManageDataDetailsContainer({
  match: {
    params: {categoryId, useCaseId},
  },
}) {
  return (
    <UseCaseCategory.Provider>
      <ManageDataDetailsDisplay categoryId={categoryId} useCaseId={useCaseId} />
    </UseCaseCategory.Provider>
  );
}
