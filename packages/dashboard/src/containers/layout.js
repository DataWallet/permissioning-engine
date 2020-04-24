import React, {lazy, Suspense, useState, useCallback, useMemo} from 'react';
import * as R from 'ramda';
import {useHistory, useLocation} from 'react-router-dom';
import dwSDK from '@datawallet/permissioning-engine-sdk/lib/index';
import {items as checklistItems} from '@datawallet/common/shared/checklist';
import Layout from '@datawallet/ui/components/dashboard/layout';
import Spinner from '@datawallet/ui/components/spinner';
import {Box} from 'grommet';
import Company from '../state/company';
import User from '../state/user';
import Onboarding from '../state/onboarding';
import Theme from '../state/theme';
import Subscription from '../state/subscription';
import Authentication from '../state/authentication';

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

export function LayoutContainer({lazyComponent: Component}) {
  const {pathname} = useLocation();
  const {push: redirect, replace} = useHistory();
  const {fetch} = Authentication.useContainer();
  const {user} = User.useContainer();
  const {
    company,
    apiSettings,
    fetchCompany,
    fetchApiSettings,
  } = Company.useContainer();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const {subscription} = Subscription.useContainer();
  const {revampedTheme} = Theme.useContainer(); // TODO: remove when we have the theme for everything

  const {
    tourOpen,
    tourEnded,
    openTourEndedModal,
    startTour,
  } = Onboarding.useContainer();

  const onDisabledClick = useCallback(() => {
    setShowUpgradeModal(true);
  }, []);

  const items = useMemo(
    () =>
      checklistItems.map(item => ({
        ...item,
        onClick: () => {
          item.actions.map(async action => {
            if (action.redirect) {
              if (action.redirect === pathname) {
                replace(action.redirect, action.state);
              } else {
                fetchCompany();
                fetchApiSettings();
                redirect(action.redirect, action.state);
              }
            } else if (action.fetch) {
              await fetch(...action.fetch);
              fetchCompany();
            } else if (action.launch.noAccountFlow) {
              // TODO: Maybe needs a modal disclaimer if no deploy was done beforehand
              // to explain this will be in default state?
              dwSDK.push(['config', company.id]);
              dwSDK.push(['launch']);
            }
          });
        },
        checked: item.checked({
          ...company,
          apiSettings,
        }),
      })),
    [
      apiSettings,
      company,
      fetch,
      fetchApiSettings,
      fetchCompany,
      pathname,
      redirect,
      replace,
    ],
  );

  return (
    <>
      <Layout
        email={user && user.email}
        company={company}
        checklistItems={items}
        companyApiSettings={apiSettings}
        onDisabledItemClick={onDisabledClick}
        startTour={startTour}
        showTour={!tourEnded && !openTourEndedModal}
        tourEnded={tourEnded}
        tourOpen={tourOpen}
        companyName={R.prop('name', company)}
        planId={R.prop('planId', subscription)}
        theme={revampedTheme}
      >
        <Suspense fallback={<Fallback />}>
          <Component />
        </Suspense>
      </Layout>

      {showUpgradeModal && (
        <Suspense fallback={<div />}>
          <UpgradeModal
            onDismiss={() => setShowUpgradeModal(false)}
            redirect={redirect}
          />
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
