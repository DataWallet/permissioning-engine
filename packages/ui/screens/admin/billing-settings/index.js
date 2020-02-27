import React, {useState, useEffect} from 'react';
import {Redirect, Route, useParams, useHistory} from 'react-router-dom';
import PropTypes from 'prop-types';
import {Box, Tabs} from 'grommet';
import clamp from 'lodash/clamp';
import capitalize from 'lodash/capitalize';
import {PLAN_IDS} from '@datawallet/constants/ccpa';

import RoundedBox from '../../../components/rounded-box';
import FormattedText from '../../../components/formatted-text';
import Content from '../../../components/dashboard/content';
import ProBadge from '../../../components/dashboard/pro-badge';

import CurrentSubscription from './current-subscription';
// import NewSubscription from './checkout';
import SubscriptionHistory from './history';
import {Tab, TabWrapper} from '../../../components/tabs';
import {PlanProp} from '../../../components/dashboard/checkout';

function Body({
  company,
  onDeleteSubscription,
  onUpdateSubscription,
  onNewSubscription,
  subscription,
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

  return (
    <Box border={{side: 'top', color: 'light-3'}}>
      <TabWrapper>
        <Tabs justify="start" activeIndex={activeIndex} onActive={onActive}>
          {tabs.map(tab => {
            const disabled =
              tab === 'credentials' &&
              company &&
              company.planId === PLAN_IDS.TIER_1;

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
                    {disabled && <ProBadge />}
                  </Box>
                }
                total={tabs.length}
                disabled={disabled}
              >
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
                        company={company}
                        subscription={subscription}
                        onDeleteSubscription={onDeleteSubscription}
                        onUpdateSubscription={onUpdateSubscription}
                        onNewSubscription={onNewSubscription}
                        isUserAllowedToEdit={isUserAllowedToEdit}
                        isUserAllowedToView={isUserAllowedToView}
                        plans={plans}
                      />
                    )}
                  />
                  {/* <Route
                    path="/settings/billing/subscription/new"
                    exact
                    render={() => (
                      <NewSubscription
                        company={company}
                        subscription={subscription}
                        onDeleteSubscription={onDeleteSubscription}
                        onUpdateSubscription={onUpdateSubscription}
                        onNewSubscription={onNewSubscription}
                        isUserAllowedToEdit={isUserAllowedToEdit}
                        isUserAllowedToView={isUserAllowedToView}
                        plans={plans}
                      />
                    )}
                  /> */}
                  <Route
                    path="/settings/billing/history"
                    render={() => (
                      <SubscriptionHistory
                        company={company}
                        invoices={invoices}
                        isUserAllowedToView={isUserAllowedToView}
                        plans={plans}
                      />
                    )}
                  />
                </Box>
              </Tab>
            );
          })}
        </Tabs>
      </TabWrapper>
    </Box>
  );
}

Body.defaultProps = {
  company: null,
  subscription: null,
  isUserAllowedToEdit: false,
  isUserAllowedToView: true,
  invoices: [],
  onDeleteSubscription: () => {},
  onUpdateSubscription: () => {},
  onNewSubscription: () => {},
};

Body.propTypes = {
  company: PropTypes.shape({
    planId: PropTypes.string,
    id: PropTypes.string,
  }),
  onDeleteSubscription: PropTypes.func,
  onUpdateSubscription: PropTypes.func,
  onNewSubscription: PropTypes.func,
  subscription: PropTypes.shape({
    type: PropTypes.oneOf(['card', 'account']),
    cardDetails: {
      lastFour: PropTypes.string,
      expirationDate: PropTypes.string,
      cardHolderName: PropTypes.string,
    },
    accountDetails: {
      redactedSWIFT: PropTypes.string,
      accountHolderName: PropTypes.string,
      // TODO: more inputs
    },
    isExpired: PropTypes.bool,
    isTrial: PropTypes.bool,
  }),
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
