import React from 'react';

import {Route, withRouter} from 'react-router-dom';

import Layout from '@datawallet/ui/components/permissioning-app/layout';
import LearnMore from '@datawallet/ui/screens/activity/learn';
import Back from '@datawallet/ui/components/back';
import {STATUSES} from '@datawallet/constants/cosmos';
import {DUMMY_COMPANY_URL} from '@datawallet/constants/urls';

import ContactUsContainer from './contact';
import ActivityContainer from './activity';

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
function HomeContainer() {
  const {publicData} = Company.useContainer();
  const {emails} = User.useContainer();
  const {requests} = Requests.useContainer();

  const pendingRequests = (requests || []).filter(
    ({status}) => status === STATUSES.PENDING,
  );

  return (
    <>
      <Route
        exact
        path="/home"
        render={() => (
          <Layout
            email={emails[0]}
            pendingRequests={pendingRequests.length}
            onCloseApp={() => {
              window.location.href = exitLink;
            }}
          >
            <ActivityContainer />
          </Layout>
        )}
      />
      <Route
        path="/home/learn"
        render={() => (
          <>
            <Back url="/home" />
            <LearnMore privacyRights={publicData.privacy || ''} />
          </>
        )}
        exact
      />
      <Route path="/home/contact" render={() => <ContactUsContainer />} exact />
    </>
  );
}
export default withRouter(HomeContainer);
