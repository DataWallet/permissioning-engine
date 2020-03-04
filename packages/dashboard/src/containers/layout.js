import React, {lazy, Suspense, useState, useCallback} from 'react';
import * as R from 'ramda';
import Layout from '@datawallet/ui/components/dashboard/layout';
import Spinner from '@datawallet/ui/components/spinner';
import {Box} from 'grommet';
import Company from '../state/company';
import User from '../state/user';
import Onboarding from '../state/onboarding';
import Subscription from '../state/subscription';

const UpgradeModal = lazy(() =>
  import('@datawallet/ui/modals/dashboard/upgrade'),
);

function Fallback() {
  return (
    <Box align="center" justify="center" height="100vh" width="100%">
      <Spinner color="primary" size="48px" />
    </Box>
  );
}

function LayoutContainer({lazyComponent: Component}) {
  const {user, hasViewedDevelopersPage} = User.useContainer();
  const {company, apiSettings} = Company.useContainer();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const {subscription} = Subscription.useContainer();

  const {
    tourOpen,
    tourEnded,
    openTourEndedModal,
    startTour,
  } = Onboarding.useContainer();

  const onDisabledClick = useCallback(() => {
    setShowUpgradeModal(true);
  }, []);

  return (
    <>
      <Layout
        email={user && user.email}
        company={company}
        hasViewedDevelopersPage={hasViewedDevelopersPage}
        companyApiSettings={apiSettings}
        onDisabledItemClick={onDisabledClick}
        startTour={startTour}
        showTour={!tourEnded && !openTourEndedModal}
        tourEnded={tourEnded}
        tourOpen={tourOpen}
        companyName={R.prop('name', company)}
        planId={R.prop('planId', subscription)}
      >
        <Suspense fallback={<Fallback />}>
          <Component />
        </Suspense>
      </Layout>

      {showUpgradeModal && (
        <Suspense fallback={<div />}>
          <UpgradeModal onDismiss={() => setShowUpgradeModal(false)} />
        </Suspense>
      )}
    </>
  );
}

const withLayout = lazyComponent => {
  return R.memoizeWith(R.identity, () => (
    <LayoutContainer lazyComponent={lazyComponent} />
  ));
};
export default withLayout;
