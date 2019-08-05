import React from 'react';
import {BrowserRouter, Route} from 'react-router-dom';

import addCustomTheme from '@datawallet/ui/theme';
import useTheme from '@datawallet/ui/use-theme';
import Container from '@datawallet/ui';
import Wait from '@datawallet/ui/screens/request/wait';
import Home from './screens/request/home';
import Account from './screens/request/account';
import RequestForm from './screens/request/request-form';
import ConfirmIdentity from './screens/request/confirm-identity';

const App = () => {
  const theme = useTheme(() =>
    Promise.resolve(
      addCustomTheme({
        // CASH-APP THEME EXAMPLE
        primary: '#28C001',
      }),
    ),
  );

  return (
    <BrowserRouter>
      <Container boxBackground="light-2" theme={theme}>
        <Route exact path="/" component={Home} />
        <Route path="/account" component={Account} />
        <Route path="/request-form" component={RequestForm} />
        <Route path="/confirm-identity" component={ConfirmIdentity} />
        <Route path="/wait" component={Wait} />
      </Container>
    </BrowserRouter>
  );
};

export default App;
