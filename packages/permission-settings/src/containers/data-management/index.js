import React from 'react';
import {Route} from 'react-router-dom';
import {withRouter} from 'react-router';
import DataManagement from '@datawallet/ui/screens/data-management';
import Explore from './explore';
import ExploreDetailContainer from './explore-detail';
import RequestDataContainer from './request-data';
import DeleteDataContainer from './delete-data';
import RequestDataLookupContainer from './request-data-lookup';
import DoNotSellContainer from './do-not-sell';
import RectifyContainer from './rectify';
import WithLayout from '../menu-layout-container';
import Company from '../../state/company';

function DataManagementContainer() {
  const {publicData} = Company.useContainer();
  return (
    <>
      <Route
        exact
        path="/data"
        render={() => (
          <WithLayout>
            <DataManagement {...publicData} />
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
      <Route path="/data/lookup" render={RequestDataLookupContainer} exact />
      {Boolean(publicData && !publicData.doNotSellDisabled) && (
        <Route path="/data/sale" render={DoNotSellContainer} exact />
      )}
      {Boolean(publicData && publicData.rectifyEnabled) && (
        <Route path="/data/rectify" render={RectifyContainer} exact />
      )}
    </>
  );
}

export default withRouter(DataManagementContainer);
