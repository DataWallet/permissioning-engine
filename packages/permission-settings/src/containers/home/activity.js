import React, {useEffect} from 'react';
import {Box, Heading} from 'grommet';
import HomeScreen from '@datawallet/ui/screens/activity/';
import Content from '@datawallet/ui/components/permissioning-app/content';
import User from '../../state/user';
import Company from '../../state/company';
import Activity from '../../state/activity';
import DataPointGroups from '../../state/data-point-groups';

function findDataPointGroupName(dataPointGroups) {
  return id => {
    const group = (dataPointGroups || []).find(x => x.id === id);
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

export default function() {
  const {publicData} = Company.useContainer();
  const {emails} = User.useContainer();
  const {fetch, fetching, activity} = Activity.useContainer();
  const {
    fetch: fetchDataPointGroups,
    dataPointGroups,
  } = DataPointGroups.useContainer();
  useEffect(() => {
    fetch();
    fetchDataPointGroups();
  }, [fetch, fetchDataPointGroups]);
  if (fetching && !activity) {
    return (
      <Content>
        <Box alignContent="center" justify="center">
          <Heading textAlign="center">Loading...</Heading>
        </Box>
      </Content>
    );
  }
  return (
    <HomeScreen
      email={emails[0]}
      companyName={publicData.name}
      activities={(activity || []).map(a => ({
        ...a,
        txDetailsParams: {
          blockChainId: a.txDetails.sender,
          blockChainMessage: a.txDetails.msg,
          blockChainMessageParams: Object.entries(a.txDetails.params || {}).map(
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
