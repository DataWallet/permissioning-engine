import React from 'react';
import {Helmet, HelmetProvider} from 'react-helmet-async';
import {Route, Redirect} from 'react-router-dom';
import {injectIntl} from 'react-intl';

import Container from '@datawallet/ui/components/data-lookup/container';

import Theme from './state/theme';
import Company from './state/company';

import Home from './screens/home';
import Existing from './screens/existing';
import CheckExisting from './screens/check-existing';
import RequestForm from './screens/request-form';
import CheckEmail from './screens/check-email';
import CheckPhone from './screens/check-phone';
import ConfirmIdentity from './screens/confirm-identity';
import Wait from './screens/wait';
import SelectRequestType from './screens/select-request-type';
import SaleForm from './screens/sale';

const App = ({intl}) => {
  const {theme} = Theme.useContainer();
  const {publicData} = Company.useContainer();

  if (!theme || !publicData) {
    return null;
  }

  const companyName = publicData.name;
  const {brandSettings} = theme.global;

  return (
    <HelmetProvider>
      <Container
        theme={theme}
        boxBackground={{
          image: brandSettings.background.image,
          color: brandSettings.background.color,
          opacity: brandSettings.background.opacity,
        }}
        helpUrl={publicData.helpUrl}
      >
        <Helmet
          title={intl.formatMessage(
            {
              id: 'home.title',
            },
            {companyName},
          )}
        />

        <Route exact path="/" component={Home} />

        <Route path="/existing/:email?" component={Existing} />
        <Route path="/check-existing" component={CheckExisting} />
        <Route
          path="/sale"
          render={() => {
            if (!publicData.doNotSellDisabled) {
              return <Redirect to="/" />;
            }
            return <SaleForm />;
          }}
        />
        <Route path="/request" exact component={SelectRequestType} />
        <Route path="/request/:requestType" component={RequestForm} />
        <Route path="/check-email" component={CheckEmail} />

        {/* prettier-ignore */}
        <Route exact path="/confirm-identity/:id" component={ConfirmIdentity} />
        <Route path="/confirm-identity/:id/phone" component={CheckPhone} />

        <Route path="/wait/:requestType" component={Wait} />
      </Container>
    </HelmetProvider>
  );
};

export default injectIntl(App);
