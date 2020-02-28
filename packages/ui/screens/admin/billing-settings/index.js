import React, {useState, useEffect} from 'react';
import {Redirect, Route, useParams, useHistory} from 'react-router-dom';
import PropTypes from 'prop-types';
import {Box, Tabs} from 'grommet';
import clamp from 'lodash/clamp';
import capitalize from 'lodash/capitalize';

import RoundedBox from '../../../components/rounded-box';
import FormattedText from '../../../components/formatted-text';
import Content from '../../../components/dashboard/content';

import CurrentSubscription from './current-subscription';
import SubscriptionHistory from './history';
import {Tab, TabWrapper} from '../../../components/tabs';
import {PlanProp} from '../../../components/dashboard/checkout';
import Spinner from '../../../components/spinner';

function Body({
  onDeleteSubscription,
  onUpdateSubscription,
  onNewSubscription,
  subscription,
  paymentMethods,
  sources,
  isUserAllowedToEdit,
  isUserAllowedToView,
  invoices,
  plans,
}) {
  const params = useParams();
  const history = useHistory();
  const tabs = ['subscription', 'history'];
  const locationIndex = tabs.findIndex(tab => tab === params.tab);
  const [activeIndex, setActiveIndex] = useState(
    clamp(locationIndex, 0, tabs.length - 1),
  );

  useEffect(() => {
    const urlIndex = clamp(locationIndex, 0, tabs.length - 1);
    if (urlIndex !== activeIndex) {
      setActiveIndex(urlIndex);
    }
  }, [activeIndex, locationIndex, params, params.tab, tabs, tabs.length]);

  function onActive(i) {
    setActiveIndex(i);
    history.push(`/settings/billing/${tabs[i]}`);
  }

  const loading = !subscription || !plans || Object.keys(plans).length === 0;

  return (
    <Box border={{side: 'top', color: 'light-3'}}>
      <TabWrapper>
        <Tabs justify="start" activeIndex={activeIndex} onActive={onActive}>
          {tabs.map(tab => {
            return (
              <Tab
                key={tab}
                plain
                title={
                  <Box
                    pad={{top: 'medium'}}
                    direction="row"
                    gap="small"
                    align="center"
                  >
                    {capitalize(tab)}
                  </Box>
                }
                total={tabs.length}
              >
                {loading && (
                  <Box align="center" pad="xlarge" justify="center">
                    <Spinner color="primary" size="48px" />
                  </Box>
                )}
                {!loading && (
                  <Box
                    border={{side: 'top', color: 'light-3'}}
                    style={{position: 'relative'}}
                  >
                    <Redirect
                      path="/settings/billing"
                      exact
                      to="/settings/billing/subscription"
                    />
                    <Route
                      path="/settings/billing/subscription"
                      exact
                      render={() => (
                        <CurrentSubscription
                          subscription={subscription}
                          paymentMethods={paymentMethods}
                          sources={sources}
                          onDeleteSubscription={onDeleteSubscription}
                          onUpdateSubscription={onUpdateSubscription}
                          onNewSubscription={onNewSubscription}
                          isUserAllowedToEdit={isUserAllowedToEdit}
                          isUserAllowedToView={isUserAllowedToView}
                          plans={plans}
                        />
                      )}
                    />
                    <Route
                      path="/settings/billing/history"
                      render={() => (
                        <SubscriptionHistory
                          invoices={invoices}
                          isUserAllowedToView={isUserAllowedToView}
                          plans={plans}
                        />
                      )}
                    />
                  </Box>
                )}
              </Tab>
            );
          })}
        </Tabs>
      </TabWrapper>
    </Box>
  );
}

Body.defaultProps = {
  subscription: null,
  paymentMethods: [],
  sources: [],
  isUserAllowedToEdit: false,
  isUserAllowedToView: true,
  invoices: [],
  onDeleteSubscription: () => {},
  onUpdateSubscription: () => {},
  onNewSubscription: () => {},
};

Body.propTypes = {
  onDeleteSubscription: PropTypes.func,
  onUpdateSubscription: PropTypes.func,
  onNewSubscription: PropTypes.func,
  subscription: PropTypes.shape({
    id: PropTypes.string,
    stripeCustomerId: PropTypes.string,
    planId: PropTypes.string,
    status: PropTypes.string,
    trialEnd: PropTypes.string,
    startDate: PropTypes.string,
    latestInvoiceId: PropTypes.string,
    createdAt: PropTypes.string,
  }),
  paymentMethods: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      stripeCustomerId: PropTypes.string,
      billingDetails: PropTypes.string,
      type: PropTypes.string,
      card: PropTypes.string,
      ideal: PropTypes.string,
      sepaDebit: PropTypes.string,
      createdAt: PropTypes.string,
      metadata: PropTypes.object,
    }),
  ),
  sources: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      stripeCustomerId: PropTypes.string,
      bankName: PropTypes.string,
      currency: PropTypes.string,
      last4: PropTypes.string,
      routingNumber: PropTypes.string,
      status: PropTypes.string,
      paymentPending: PropTypes.string,
      createdAt: PropTypes.string,
      metadata: PropTypes.object,
    }),
  ),
  invoices: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      // TODO: some props
    }),
  ),
  isUserAllowedToEdit: PropTypes.bool,
  isUserAllowedToView: PropTypes.bool,
  plans: PropTypes.shape({
    essentials_monthly: PropTypes.shape(PlanProp),
    essentials_yearly: PropTypes.shape(PlanProp),
    professional_monthly: PropTypes.shape(PlanProp),
    professional_yearly: PropTypes.shape(PlanProp),
  }).isRequired,
};

function BillingScreen(props) {
  return (
    <Content>
      <RoundedBox
        contentBoxStyle={{width: 'xlarge'}}
        headerPadding={{vertical: '0px', horizontal: '0px'}}
        headerRender={() => (
          <Box
            direction="row"
            align="center"
            justify="between"
            width="600px"
            pad="large"
            style={{position: 'relative'}}
          >
            <FormattedText
              id="settings.billing.title"
              defaultMessage="Billing"
              size="xxlarge"
              weight={500}
            />
          </Box>
        )}
        render={() => <Body {...props} />}
      />
    </Content>
  );
}

BillingScreen.defaultProps = Body.defaultProps;
BillingScreen.propTypes = Body.propTypes;

export default BillingScreen;
