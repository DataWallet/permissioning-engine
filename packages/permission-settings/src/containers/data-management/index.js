import React from 'react';
import {Route} from 'react-router-dom';
import {withRouter} from 'react-router';
import DataManagement from '@datawallet/ui/screens/data-management';
import Layout from '@datawallet/ui/components/permissioning-app/layout';
import {DUMMY_COMPANY_URL} from '@datawallet/constants/urls';
import {STATUSES} from '@datawallet/constants/cosmos';
import Explore from './explore';
import ExploreDetailContainer from './explore-detail';
import RequestDataContainer from './request-data';
import DeleteDataContainer from './delete-data';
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
function DataManagementContainer() {
  const {requests} = Requests.useContainer();
  const {emails} = User.useContainer();

  const pendingRequests = (requests || []).filter(
    ({status}) => status === STATUSES.PENDING,
  );

  return (
    <>
      <Route
        exact
        path="/data"
        render={() => (
          <Layout
            email={emails[0]}
            pendingRequests={pendingRequests.length}
            onCloseApp={() => {
              window.location.href = exitLink;
            }}
          >
            <DataManagement />
          </Layout>
        )}
      />

      <Route path="/data/explore" render={Explore} exact />
      <Route
        path="/data/explore/:dataPointGroupId"
        render={ExploreDetailContainer}
        exact
      />
      <Route path="/data/download" render={RequestDataContainer} exact />
      <Route path="/data/delete" render={DeleteDataContainer} exact />
    </>
  );
}

export default withRouter(DataManagementContainer);
