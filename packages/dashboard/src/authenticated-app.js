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
const CcpaMatrix = lazy(() => import('./containers/ccpa-matrix'));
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
        <Route path="/home" render={withLayout(Home)} />
        <Route
          path="/data-mapping/data-uses"
          render={withLayout(Permissions)}
        />
        <Route
          path="/data-mapping/data-objects"
          render={withLayout(DataObjects)}
        />
        <Route
          path="/data-mapping/data-sources"
          render={withLayout(DataSources)}
        />
        <Route path="/data-mapping/matrix" render={withLayout(CcpaMatrix)} />
        <Redirect from="/data-mapping" to="/data-mapping/data-objects" exact />
        <Route exact path="/requests" render={withLayout(Activity)} />
        <Route
          path="/settings/integrations"
          render={withLayout(Integrations)}
        />
        <Route exact path="/branding" render={withLayout(Branding)} />
        <Route exact path="/settings/team" render={withLayout(ListMembers)} />
        <Route
          exact
          path="/settings/team/new"
          component={withLayout(wrapLazy(InviteMember))}
        />
        <Route
          exact
          path="/settings/team/edit/:userId"
          render={withLayout(EditMember)}
        />
        <Redirect from="/settings" to="/settings/company" exact />
        <Route exact path="/settings/account" render={withLayout(Profile)} />
        <Route exact path="/settings/privacy" render={withLayout(Privacy)} />
        <Route
          exact
          path="/settings/company"
          render={withLayout(CompanyProfile)}
        />
        <Route
          exact
          path="/settings/billing/:tab?"
          render={withLayout(Billing)}
        />
        <Route exact path="/developers/:tab?" render={withLayout(Developers)} />
        <Redirect from="/settings/deploy" to="/settings/deploy/new" exact />
        <Route
          exact
          path="/settings/deploy/versions/:id"
          render={withLayout(View)}
        />
        <Route path="/settings/deploy/:tab" render={withLayout(Versions)} />
        <Route path="/logout" component={Logout} />
        <Redirect from="*" to="/home" />
      </Switch>
    </>
  );
}
