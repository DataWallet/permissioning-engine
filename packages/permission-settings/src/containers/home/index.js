import React, {useEffect} from 'react';
import {Box, Heading} from 'grommet';

import {Route} from 'react-router-dom';

import Content from '@datawallet/ui/components/permissioning-app/content';
import Layout from '@datawallet/ui/components/permissioning-app/layout';
import HomeScreen from '@datawallet/ui/screens/activity/';
import LearnMore from '@datawallet/ui/screens/activity/learn';
import Back from '@datawallet/ui/components/back';
import {STATUSES} from '@datawallet/constants/cosmos';
import {DUMMY_COMPANY_URL} from '@datawallet/constants/urls';

import ContactUsContainer from './contact';

import Activity from '../../state/activity';
import DataPointGroups from '../../state/data-point-groups';
import Company from '../../state/company';
import User from '../../state/user';
import Requests from '../../state/requests';

//   TODO: move it to common
let exitLink;
if (window.location !== window.parent.location) {
  // The page is in an iframe
  exitLink = DUMMY_COMPANY_URL;
} else {
  // The page is not in an iframe
  exitLink = `${DUMMY_COMPANY_URL}/with-account`;
}
/**
 *
 * @param {{id: string, name: string}[]} dataPointGroups
 * @returns {(string) => string}
 */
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

function Home() {
  const {publicData} = Company.useContainer();
  const {emails} = User.useContainer();
  const {requests} = Requests.useContainer();
  const pendingRequests = (requests || []).filter(
    ({status}) => status === STATUSES.PENDING,
  );
  const {
    fetch: fetchDataPointGroups,
    dataPointGroups,
  } = DataPointGroups.useContainer();
  const {error, fetch, fetching, activity} = Activity.useContainer();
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
    <Layout
      email={emails[0]}
      pendingRequests={pendingRequests.length}
      onCloseApp={() => {
        window.location.href = exitLink;
      }}
    >
      <HomeScreen
        email={emails[0]}
        companyName={publicData.name}
        activities={(activity || []).map(a => ({
          ...a,
          dataPointGroups: (a.dataPointGroups || []).map(
            findDataPointGroupName(dataPointGroups),
          ),
          txDetailsParams: {
            blockChainId: a.txDetails.sender,
            blockChainMessage: a.txDetails.msg,
            blockChainMessageParams: Object.entries(a.txDetails.params).map(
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
    </Layout>
  );
}

export default function HomeContainer() {
  return (
    <>
      <Route exact path="/" render={() => <Home />} />
      <Route
        path="/learn"
        render={() => (
          <>
            <Back url="/" />
            <LearnMore />
          </>
        )}
        exact
      />
      <Route path="/contact" render={() => <ContactUsContainer />} exact />
    </>
  );
}
