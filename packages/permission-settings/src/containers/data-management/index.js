import React from 'react';
import {Route} from 'react-router-dom';
import {withRouter} from 'react-router';
import DataManagement from '@datawallet/ui/screens/data-management';
import Explore from './explore';
import ExploreDetailContainer from './explore-detail';
import RequestDataContainer from './request-data';
import DeleteDataContainer from './delete-data';
import CcpaMatrixContainer from './ccpa-matrix';
import WithLayout from '../menu-layout-container';

function DataManagementContainer() {
  return (
    <>
      <Route
        exact
        path="/data"
        render={() => (
          <WithLayout>
            <DataManagement />
          </WithLayout>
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
      <Route path="/data/ccpa-matrix" render={CcpaMatrixContainer} exact />
    </>
  );
}

export default withRouter(DataManagementContainer);
