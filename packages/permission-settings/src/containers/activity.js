import React, {useEffect} from 'react';
import ActivityScreen from '@datawallet/ui/screens/activity/';
import Content from '@datawallet/ui/components/permissioning-app/content';
import {Box, Heading} from 'grommet';

import Activity from '../state/activity';

function ActivityDisplay() {
  const {error, fetch, fetching, activity} = Activity.useContainer();
  useEffect(() => fetch(), []);

  if (fetching || !activity) {
    return (
      <Content>
        <Box alignContent="center" justify="center">
          <Heading textAlign="center">Loading...</Heading>
        </Box>
      </Content>
    );
  }

  if (error) {
    return (
      <Content>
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

  return <ActivityScreen activities={activity} />;
}

export default function ActivityContainer() {
  return (
    <Activity.Provider>
      <ActivityDisplay />
    </Activity.Provider>
  );
}
