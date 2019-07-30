import React, {useState, useEffect} from 'react';
import {Link} from 'react-router-dom';
import ManageDataDetails, {
  ManageDataDetailsPlaceholder,
} from '@datawallet/ui/screens/manage-data-details';
import Content from '@datawallet/ui/components/permissioning-app/content';
import {Box, Heading} from 'grommet';
import {createContainer} from 'unstated-next';
import {getUseCaseCategory, addOptedOutUseCaseToUser, removeOptedOutUseCaseFromUser} from '../data/fake-api';

function useUseCaseCategory() {
  const [category, setCategory] = useState(null);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState(null);

  const fetch = id => {
    setFetching(true);
    getUseCaseCategory(id)
      .then(res => {
        setCategory({
          ...res,
          useCases: res.useCases.map(useCase => ({
            ...useCase,
            handleToggleChange: async () => {
              setFetching(true);
              if (useCase.optedIn) {
                await addOptedOutUseCaseToUser('patricio', useCase.id)
              }
              else {
                await removeOptedOutUseCaseFromUser('patricio', useCase.id)
              }
              fetch(id)
            }
          }))
        });
        setFetching(false);
      })
      .catch(err => {
        setError(err);
        setFetching(false);
      });
  };

  return {
    category,
    fetching,
    error,
    fetch,
  };
}

const UseCaseCategory = createContainer(useUseCaseCategory);

function ManageDataDetailsDisplay({categoryId}) {
  const {category, fetching, error, fetch} = UseCaseCategory.useContainer();
  useEffect(() => fetch(categoryId), [categoryId]);

  if (fetching || ! category) {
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
      useCases={useCases}
    />
  );
}

export default function ManageDataDetailsContainer({
  match: {
    params: {id},
  },
}) {
  return (
    <UseCaseCategory.Provider>
      <ManageDataDetailsDisplay categoryId={id} />
    </UseCaseCategory.Provider>
  );
}
