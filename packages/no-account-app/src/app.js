import React from 'react';
import {Route} from 'react-router-dom';

import addCustomTheme from '@datawallet/ui/theme';
import useTheme from '@datawallet/ui/use-theme';

import Container from '@datawallet/ui/components/data-lookup/container';
import Wait from '@datawallet/ui/screens/data-lookup/wait';

import Home from './screens/home';
import Existing from './screens/existing';
import CheckExisting from './screens/check-existing';
import RequestForm from './screens/request-form';
import CheckEmail from './screens/check-email';
import CheckPhone from './screens/check-phone';
import ConfirmIdentity from './screens/confirm-identity';

const App = () => {
  const theme = useTheme(() =>
    Promise.resolve(
      addCustomTheme({
        primary: '#eb3e51',
        accent: '#4B4D8C',
        background: {
          color: '#30387B',
          opacity: 0.8,
          image:
            'https://s3.eu-central-1.amazonaws.com/test.pnyks.com/6175fdc3-4102-433e-93af-f5b4566960f2',
        },
        logo: {
          image:
            'https://s3.eu-central-1.amazonaws.com/test.pnyks.com/420fef79-1d0f-429c-83d2-92e9550c9032',
          background: 'transparent',
        },
      }),
    ),
  );

  return (
    theme && (
      <Container theme={theme}>
        <Route exact path="/" component={Home} />

        <Route path="/existing" component={Existing} />
        <Route path="/check-existing" component={CheckExisting} />

        <Route path="/request-form" component={RequestForm} />
        <Route path="/check-email" component={CheckEmail} />

        {/* prettier-ignore */}
        <Route exact path="/confirm-identity/:id" component={ConfirmIdentity} />
        <Route path="/confirm-identity/:id/phone" component={CheckPhone} />

        <Route path="/wait" component={Wait} />
      </Container>
    )
  );
};

export default App;
