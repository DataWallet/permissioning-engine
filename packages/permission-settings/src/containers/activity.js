import React, {useEffect} from 'react';
import ActivityScreen from '@datawallet/ui/screens/activity/';
import Content from '@datawallet/ui/components/permissioning-app/content';
import {Box, Heading} from 'grommet';

import Activity from '../state/activity';
import Company from '../state/company';
import DataPointGroups from '../state/data-point-groups';
import User from '../state/user';

/**
 *
 * @param {{id: string, name: string}[]} dataPointGroups
 * @returns {(string) => string}
 */
function findDataPointGroupName(dataPointGroups) {
  return id => {
    const group = (dataPointGroups || []).find(x => x.publicId === id);
    if (!group) {
      return null;
    }
    return group.name;
  };
}

function makeDescription({activity, name, dataPointGroups, companyName}) {
  if (name === 'sender') {
    return 'Your Blockchain ID';
  }
  if (name === 'useCaseId') {
    return activity.useCase;
  }
  if (name === 'dataPointGroupIds') {
    return activity.dataPointGroups
      .map(findDataPointGroupName(dataPointGroups))
      .join(', ');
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
  if (name === 'companyId') {
    return `Company ID of ${companyName}`;
  }
  return null;
}

function ActivityDisplay() {
  const {publicData} = Company.useContainer();
  const {emails} = User.useContainer();
  const {
    fetch: fetchDataPointGroups,
    dataPointGroups,
  } = DataPointGroups.useContainer();
  const {
    error,
    fetch: fetchActivity,
    fetching,
    activity,
  } = Activity.useContainer();

  useEffect(() => {
    fetchActivity();
    fetchDataPointGroups();
  }, [fetchActivity, fetchDataPointGroups]);

  if (fetching && !activity) {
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
      email={emails[0]}
      companyName={publicData.name}
      activities={(activity || []).map(a => {
        const txDetails = a.txDetails || {};
        return {
          ...a,
          dataPointGroups: (a.dataPointGroups || []).map(dpg => dpg.name),
          txDetailsParams: {
            blockChainId: txDetails.sender,
            blockChainMessage: txDetails.msg,
            blockChainMessageParams: Object.entries(txDetails.params || []).map(
              ([name, value]) => ({
                description: makeDescription({
                  name,
                  activity: a,
                  dataPointGroups,
                  companyName: (publicData || {}).name,
                }),
                name,
                value,
              }),
            ),
            blockNumber: txDetails.blockNumber,
            date: a.date,
            transactionHash: txDetails.hash,
            useCaseId: a.useCaseId,
            useCaseName: a.useCase,
          },
        };
      })}
    />
  );
}

export default function ActivityContainer() {
  return <ActivityDisplay />;
}
