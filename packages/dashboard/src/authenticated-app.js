import React, {lazy, useState, useEffect} from 'react';
import {useLocation, Switch, Route, Redirect} from 'react-router-dom';
import Onboarding from '@datawallet/ui/components/dashboard/onboarding';
import TourEnded from '@datawallet/ui/modals/dashboard/tour-ended';
import AdminSetup from '@datawallet/ui/modals/dashboard/quick-start';

import User from './state/user';
import Company from './state/company';
import Authentication from './state/authentication';
import OnboardingState from './state/onboarding';
import Subscription from './state/subscription';
import PaymentMethods from './state/payment-methods';
import isPaymentRequired from './utils/payment-required';

import withLayout from './containers/layout';

const Logout = lazy(() => import('./containers/auth/logout'));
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

export default function AuthenticatedApp() {
  const location = useLocation();
  const {logout, firstLogin, setFirstLogin} = Authentication.useContainer();
  const {user, fetchUser} = User.useContainer();
  const {company, fetchCompany, fetchApiSettings} = Company.useContainer();
  const {subscription, fetchSubscription} = Subscription.useContainer();
  const {
    paymentMethods,
    fetchPaymentMethods,
    sources,
    fetchSources,
  } = PaymentMethods.useContainer();

  const {
    onBoardingStep,
    tourOpen,
    openTourEndedModal,
    nextStep,
    prevStep,
    startTour,
    pauseTour,
    endTour,
    closeTourEndedModal,
    ONBOARDING_STEPS,
  } = OnboardingState.useContainer();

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

  const [isModalClosedManually, setIsModalClosedManually] = useState(false);

  const showPaymentModal = isModalClosedManually
    ? false
    : !location.pathname.startsWith('/settings/billing') &&
      isPaymentRequired({
        authenticated: true,
        company,
        subscription,
        paymentMethods,
        sources,
      });

  if (!user) {
    return null;
  }

  return (
    <>
      {firstLogin && company && (
        <AdminSetup
          onDismiss={() => {
            setFirstLogin(false);
            startTour();
          }}
        />
      )}
      {tourOpen && (
        <Onboarding
          onRequestClose={pauseTour}
          isOpen={tourOpen}
          steps={ONBOARDING_STEPS}
          nextStep={nextStep}
          prevStep={prevStep}
          startAt={onBoardingStep || 0}
          goToStep={onBoardingStep}
          disableInteraction={false}
          endTour={endTour}
        />
      )}
      {openTourEndedModal && <TourEnded onDismiss={closeTourEndedModal} />}

      {showPaymentModal && (
        <Billing
          presentation="modal"
          onClose={() => setIsModalClosedManually(true)}
        />
      )}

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
        <Route exact path="/team/new" component={InviteMember} />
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
        <Route path="/logout" component={() => <Logout onLoad={logout} />} />
        <Redirect from="*" to="/request-log" />
      </Switch>
    </>
  );
}
