import React, {useState, useEffect} from 'react';
import {Link} from 'react-router-dom';
import ManageDataDetails, {
  ManageDataDetailsPlaceholder,
} from '@datawallet/ui/screens/manage-data-details';
import Content from '@datawallet/ui/components/permissioning-app/content';
import {Box, Heading} from 'grommet';
import {createContainer} from 'unstated-next';
import {Record, Map} from 'immutable';
import {
  getUseCaseCategory,
  addOptedOutUseCaseToUser,
  removeOptedOutUseCaseFromUser,
} from '../data/fake-api';

const DataPointRecord = Record({
  id: null,
  name: null,
});

const UseCaseRecord = Record({
  dataPoints: [],
  fetching: null,
  icon: null,
  id: null,
  longDescription: null,
  name: null,
  optedIn: null,
  shortDescription: null,
});

const UseCaseCategoryRecord = Record({
  description: null,
  name: null,
  useCases: Map(),
});

function categoryRecordFromResponse(res) {
  return UseCaseCategoryRecord({
    ...res,
    useCases: res.useCases.reduce(
      (acc, u) =>
        acc.set(
          u.id,
          UseCaseRecord({...u, dataPoints: u.dataPoints.map(DataPointRecord)}),
        ),
      Map(),
    ),
  });
}

function useFetch(fetcher, onResponse) {
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState(null);

  const fetch = (...args) => {
    setFetching(true);
    fetcher(...args)
      .then(res => {
        onResponse(res);
        setFetching(false);
      })
      .catch(err => {
        setError(err);
        setFetching(false);
      });
  };

  return {
    error,
    fetch,
    fetching,
  };
}

function useUseCaseCategory() {
  const [category, setCategory] = useState(null);
  return {
    category,
    toggle: async useCase => {
      setCategory(latest =>
        latest.updateIn(['useCases', useCase.id], u =>
          u.merge({fetching: true, optedIn: !u.optedIn}),
        ),
      );
      if (useCase.optedIn) {
        await addOptedOutUseCaseToUser('patricio', useCase.id);
      } else {
        await removeOptedOutUseCaseFromUser('patricio', useCase.id);
      }
      setCategory(latest =>
        latest.setIn(['useCases', useCase.id, 'fetching'], false),
      );
    },
    ...useFetch(
      id => getUseCaseCategory(id),
      res => {
        setCategory(categoryRecordFromResponse(res));
      },
    ),
  };
}

const UseCaseCategory = createContainer(useUseCaseCategory);

function ManageDataDetailsDisplay({categoryId}) {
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
      useCases={Array.from(useCases.values()).map(v => v.toJS())}
      onToggle={toggle}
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
