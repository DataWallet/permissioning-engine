import React from 'react';

import {Route, withRouter} from 'react-router-dom';

import LearnMore from '@datawallet/ui/screens/activity/learn';
import Back from '@datawallet/ui/components/back';

import ContactUsContainer from './contact';
import ActivityContainer from './activity';

import Company from '../../state/company';
import WithLayout from '../menu-layout-container';

function HomeContainer() {
  const {publicData} = Company.useContainer();
  return (
    <>
      <Route
        exact
        path="/home"
        render={() => (
          <WithLayout>
            <ActivityContainer />
          </WithLayout>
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
