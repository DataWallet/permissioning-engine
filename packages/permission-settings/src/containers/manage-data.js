import React, {useEffect} from 'react';
import * as R from 'ramda';
import ManageData from '@datawallet/ui/screens/manage-data';
import Content from '@datawallet/ui/components/permissioning-app/content';
import {Link} from 'react-router-dom';
import {Box, Heading} from 'grommet';
import UseCaseCategories from '../state/use-case-categories';
import DataPointGroups from '../state/data-point-groups';
import Requests from '../state/requests';

const requestsToProps = R.ifElse(
  R.isNil,
  R.always([]),
  R.map(r => ({
    heading: 'Preparing your data download',
    requestedAt: r.DateTime,
    status: r.Action,
    title: 'Your data download progress',
  })),
);

function ManageDataDisplay() {
  const {
    categories,
    fetching,
    error,
    fetch: fetchCategories,
  } = UseCaseCategories.useContainer();
  const {requests, fetch: fetchRequests} = Requests.useContainer();
  const {
    requestingDataPointGroups,
    dataPointGroups,
    onDataPointChange,
    onDeleteSelected,
    onDownloadSelected,
    fetch: fetchDataPointGroups,
  } = DataPointGroups.useContainer();

  useEffect(() => {
    fetchCategories();
    fetchRequests();
    fetchDataPointGroups();
  }, []);

  if (fetching || !categories) {
    return (
      <Content>
        <Link to="/data">Go back</Link>
        <Box alignContent="center" justify="center">
          <Heading textAlign="center">Loading...</Heading>
        </Box>
      </Content>
    );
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

  return (
    <ManageData
      useCaseCategories={categories}
      dataPointGroups={dataPointGroups}
      onDataPointChange={onDataPointChange}
      onDeleteSelected={(...args) =>
        onDeleteSelected(...args).then(fetchRequests)
      }
      onDownloadSelected={(...args) =>
        onDownloadSelected(...args).then(fetchRequests)
      }
      requests={requestsToProps(requests)}
      requestingDataPointGroups={requestingDataPointGroups}
    />
  );
}

export default function ManageDataContainer() {
  return (
    <UseCaseCategories.Provider>
      <DataPointGroups.Provider>
        <ManageDataDisplay />
      </DataPointGroups.Provider>
    </UseCaseCategories.Provider>
  );
}
