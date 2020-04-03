import React, {useState, useEffect, useMemo} from 'react';
import {Route, useParams, useHistory} from 'react-router-dom';
import PropTypes from 'prop-types';
import {Box, Tabs} from 'grommet';
import clamp from 'lodash/clamp';
import capitalize from 'lodash/capitalize';

import styled from 'styled-components';
import RoundedBox from '../../../components/rounded-box';
import FormattedText from '../../../components/formatted-text';
import Content from '../../../components/dashboard/content';

import CurrentSubscription from './current-subscription';
import SubscriptionHistory from './history';
import {Tab, TabWrapper} from '../../../components/tabs';
import {PlanProp} from '../../../components/dashboard/checkout';

const ScrollableTabWrapper = styled(TabWrapper)`
  [role='tablist'] > :first-child {
    margin-bottom: 16px;
  }
  [role='tabpanel'] {
    overflow: scroll;
  }
`;

const tabs = ['subscription', 'history'];

function Body({
  onCancelSubscriptionRenewal,
  onResumeAutoRenewal,
  onUpdateSubscription,
  onNewSubscription,
  subscription,
  scheduledSubscription,
  paymentMethods,
  sources,
  isUserAllowedToEdit,
  isUserAllowedToView,
  invoices,
  fetchingInvoices,
  plans,
}) {
  const params = useParams();
  const history = useHistory();
  const locationIndex = tabs.findIndex(tab => tab === params.tab);
  const [activeIndex, setActiveIndex] = useState(
    clamp(locationIndex, 0, tabs.length - 1),
  );

  useEffect(() => {
    const urlIndex = clamp(locationIndex, 0, tabs.length - 1);
    if (locationIndex === -1) {
      setActiveIndex(urlIndex);
      history.push(`/settings/billing/${tabs[urlIndex]}`);
    } else if (urlIndex !== activeIndex) {
      setActiveIndex(urlIndex);
    }
  }, [activeIndex, history, locationIndex, params, params.tab]);

  function onActive(i) {
    setActiveIndex(i);
    history.push(`/settings/billing/${tabs[i]}`);
  }

  const loading = useMemo(() => !plans || Object.keys(plans).length === 0, [
    plans,
  ]);

  return (
    <Box border={{side: 'top', color: 'light-3'}}>
      <ScrollableTabWrapper>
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
                <Box
                  border={{side: 'top', color: 'light-3'}}
                  style={{position: 'relative'}}
                >
                  <Route
                    path="/settings/billing/subscription"
                    exact
                    render={() => (
                      <CurrentSubscription
                        subscription={subscription}
                        scheduledSubscription={scheduledSubscription}
                        paymentMethods={paymentMethods}
                        sources={sources}
                        onCancelSubscriptionRenewal={
                          onCancelSubscriptionRenewal
                        }
                        onResumeAutoRenewal={onResumeAutoRenewal}
                        onUpdateSubscription={onUpdateSubscription}
                        onNewSubscription={onNewSubscription}
                        isUserAllowedToEdit={isUserAllowedToEdit}
                        isUserAllowedToView={isUserAllowedToView}
                        plans={plans}
                        loading={loading}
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
                        loading={fetchingInvoices}
                      />
                    )}
                  />
                </Box>
              </Tab>
            );
          })}
        </Tabs>
      </ScrollableTabWrapper>
    </Box>
  );
}

Body.defaultProps = {
  subscription: null,
  scheduledSubscription: null,
  paymentMethods: [],
  sources: [],
  isUserAllowedToEdit: false,
  isUserAllowedToView: true,
  invoices: [],
  fetchingInvoices: false,
  onCancelSubscriptionRenewal: () => {},
  onResumeAutoRenewal: () => {},
  onUpdateSubscription: () => {},
  onNewSubscription: () => {},
};

Body.propTypes = {
  onCancelSubscriptionRenewal: PropTypes.func,
  onResumeAutoRenewal: PropTypes.func,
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
    currentPeriodEnd: PropTypes.string,
    cancelAtPeriodEnd: PropTypes.bool,
    canceledAt: PropTypes.string,
  }),
  scheduledSubscription: PropTypes.shape({
    id: PropTypes.string,
    stripeCustomerId: PropTypes.string,
    planId: PropTypes.string,
    startDate: PropTypes.string,
    createdAt: PropTypes.string,
    currentPeriodEnd: PropTypes.string,
    cancelAtPeriodEnd: PropTypes.bool,
  }),
  paymentMethods: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      stripeCustomerId: PropTypes.string,
      billingDetails: PropTypes.shape({
        name: PropTypes.string,
      }),
      type: PropTypes.string,
      card: PropTypes.shape({
        last4: PropTypes.string,
        exp_month: PropTypes.number,
        exp_year: PropTypes.number,
      }),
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
  invoices: SubscriptionHistory.propTypes.invoices,
  fetchingInvoices: PropTypes.bool,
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
        containerBoxStyle={{width: '100%'}}
        contentBoxStyle={{
          style: {maxHeight: 'calc(100vh - 205px)'},
          overflow: 'hidden',
        }}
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
