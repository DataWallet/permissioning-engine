import React from 'react';
import {Helmet} from 'react-helmet';
import {Route} from 'react-router-dom';
import {injectIntl} from 'react-intl';

import Container from '@datawallet/ui/components/data-lookup/container';
import Wait from '@datawallet/ui/screens/data-lookup/wait';

import Theme from './state/theme';
import Company from './state/company';

import Home from './screens/home';
import Existing from './screens/existing';
import CheckExisting from './screens/check-existing';
import RequestForm from './screens/request-form';
import CheckEmail from './screens/check-email';
import CheckPhone from './screens/check-phone';
import ConfirmIdentity from './screens/confirm-identity';

const App = ({intl}) => {
  const {publicData} = Company.useContainer();
  const {theme} = Theme.useContainer();
  const {brandSettings} = theme.global;

  const companyName = publicData && publicData.name;

  return (
    <Container
      theme={theme}
      boxBackground={{
        image: brandSettings.background.image,
        color: brandSettings.background.color,
        opacity: brandSettings.background.opacity,
      }}
      minBoxHeight="100vh"
    >
      <Helmet
        title={intl.formatMessage({
          id: 'app.title',
          defaultMessage: `Your Data${
            companyName ? ` and ${companyName}` : ''
          }`,
        })}
      />

      <Route exact path="/" component={Home} />

      <Route path="/existing/:email?" component={Existing} />
      <Route path="/check-existing" component={CheckExisting} />

      <Route path="/request-form" component={RequestForm} />
      <Route path="/check-email" component={CheckEmail} />

      {/* prettier-ignore */}
      <Route exact path="/confirm-identity/:id" component={ConfirmIdentity} />
      <Route path="/confirm-identity/:id/phone" component={CheckPhone} />

      <Route
        path="/wait"
        render={() => <Wait companyName={publicData.name} />}
      />
    </Container>
  );
};

export default injectIntl(App);
