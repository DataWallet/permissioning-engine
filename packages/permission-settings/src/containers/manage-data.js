import React, {useEffect} from 'react';
import ManageData from '@datawallet/ui/screens/manage-data';
import Content from '@datawallet/ui/components/permissioning-app/content';
import {Link} from 'react-router-dom';
import {Box, Heading} from 'grommet';
import UseCaseCategories from '../state/use-case-categories';
import DataPointGroups from '../state/data-point-groups';

const requests = [];

function ManageDataDisplay() {
  const {categories, fetching, error, fetch} = UseCaseCategories.useContainer();
  useEffect(fetch, []);

  const {dataPointGroups, onDataPointChange} = DataPointGroups.useContainer();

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
      dataPointGroup={dataPointGroups}
      onDataPointChange={onDataPointChange}
      requests={requests}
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
