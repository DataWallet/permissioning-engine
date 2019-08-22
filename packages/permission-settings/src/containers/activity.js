import React, {useEffect} from 'react';
import ActivityScreen from '@datawallet/ui/screens/activity/';
import Content from '@datawallet/ui/components/permissioning-app/content';
import {Box, Heading} from 'grommet';

import Activity from '../state/activity';

function makeDescription({activity, name}) {
  if (name === 'sender') {
    return 'Your Blockchain ID';
  }
  if (name === 'useCaseId') {
    return activity.useCase;
  }
  if (name === 'dataPointGroupIds') {
    return activity.dataPointGroups.map(x => x.name).join(', ');
  }
  if (name === 'dataPointGroupRequestId') {
    return 'ID of your request';
  }
  if (name === 'action') {
    return 'Your selected action';
  }
  if (name === 'user') {
    return 'Your user ID';
  }
  return null;
}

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

  return (
    <ActivityScreen
      activities={activity.map(a => ({
        ...a,
        dataPointGroups: (a.dataPointGroups || []).map(x => x.name),
        txDetailsParams: {
          blockChainId: a.txDetails.sender,
          blockChainMessage: a.txDetails.msg,
          blockChainMessageParams: Object.entries(a.txDetails.params).map(
            ([name, value]) => ({
              description: makeDescription({name, activity: a}),
              name,
              value,
            }),
          ),
          blockNumber: a.txDetails.blockNumber,
          date: a.date,
          transactionHash: a.txHash,
          useCaseId: a.useCaseId,
          useCaseName: a.useCase,
        },
      }))}
    />
  );
}

export default function ActivityContainer() {
  return (
    <Activity.Provider>
      <ActivityDisplay />
    </Activity.Provider>
  );
}
