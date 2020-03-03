import React, {lazy, useEffect, Suspense} from 'react';
import {Switch, Route, Redirect} from 'react-router-dom';

import User from './state/user';
import Company from './state/company';
import Subscription from './state/subscription';
import PaymentMethods from './state/payment-methods';

import withLayout from './containers/layout';
import Logout from './containers/auth/logout';

const ModalsContainer = lazy(() => import('./containers/modals'));
const Integrations = lazy(() => import('./containers/integrations'));
const Permissions = lazy(() => import('./containers/permissions'));
const DataObjects = lazy(() => import('./containers/data-objects'));
const DataSources = lazy(() => import('./containers/data-sources'));
const Home = lazy(() => import('./containers/home'));
const Activity = lazy(() => import('./containers/activity'));
const Branding = lazy(() => import('./containers/branding'));
const ListMembers = lazy(() => import('./containers/team/list-members'));
const EditMember = lazy(() => import('./containers/team/edit-member'));
const InviteMember = lazy(() => import('./containers/team/invite-member'));
const Profile = lazy(() => import('./containers/settings/profile'));
const CompanyProfile = lazy(() => import('./containers/settings/company'));
const Billing = lazy(() => import('./containers/settings/billing'));
const Privacy = lazy(() => import('./containers/settings/privacy'));
const Developers = lazy(() => import('./containers/settings/developers'));
const View = lazy(() => import('./containers/versions/view'));
const Versions = lazy(() => import('./containers/versions'));

const wrapLazy = LazyComponent => () => (
  <Suspense fallback={<div />}>
    <LazyComponent />
  </Suspense>
);

export default function AuthenticatedApp() {
  const {user, fetchUser} = User.useContainer();
  const {fetchCompany, fetchApiSettings} = Company.useContainer();
  const {fetchSubscription} = Subscription.useContainer();
  const {fetchPaymentMethods, fetchSources} = PaymentMethods.useContainer();

  useEffect(() => {
    fetchUser();
    fetchCompany();
    fetchSubscription();
    fetchPaymentMethods();
    fetchSources();
    fetchApiSettings();
  }, [
    fetchUser,
    fetchSubscription,
    fetchPaymentMethods,
    fetchSources,
    fetchCompany,
    fetchApiSettings,
  ]);

  if (!user) {
    return null;
  }

  return (
    <>
      <Suspense fallback={<div />}>
        <ModalsContainer />
      </Suspense>

      <Switch>
        <Route path="/request-log" component={withLayout(Home)} />
        <Route
          path="/data-mapping/permissions"
          component={withLayout(Permissions)}
        />
        <Route
          path="/data-mapping/data-objects"
          component={withLayout(DataObjects)}
        />
        <Route
          path="/data-mapping/data-sources"
          component={withLayout(DataSources)}
        />
        <Redirect from="/data-mapping" to="/data-mapping/permissions" exact />
        <Route path="/integrations" component={withLayout(Integrations)} />
        <Route exact path="/requests" component={withLayout(Activity)} />
        <Route exact path="/branding" component={withLayout(Branding)} />
        <Route exact path="/team" component={withLayout(ListMembers)} />
        <Route exact path="/team/new" component={wrapLazy(InviteMember)} />
        <Route
          exact
          path="/team/edit/:userId"
          component={withLayout(EditMember)}
        />
        <Redirect from="/settings" to="/settings/company" exact />
        <Route exact path="/settings/account" component={withLayout(Profile)} />
        <Route exact path="/settings/privacy" component={withLayout(Privacy)} />
        <Route
          exact
          path="/settings/company"
          component={withLayout(CompanyProfile)}
        />
        <Route
          exact
          path="/settings/billing/:tab?"
          component={withLayout(Billing)}
        />
        <Route
          exact
          path="/settings/developers/:tab?"
          component={withLayout(Developers)}
        />
        <Redirect from="/deploy" to="/deploy/new" exact />
        <Route exact path="/deploy/versions/:id" component={withLayout(View)} />
        <Route path="/deploy/:tab" component={withLayout(Versions)} />
        <Route path="/logout" component={Logout} />
        <Redirect from="*" to="/request-log" />
      </Switch>
    </>
  );
}
