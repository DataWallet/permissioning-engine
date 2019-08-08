import React from 'react';
import {BrowserRouter, Route} from 'react-router-dom';

import addCustomTheme from '@datawallet/ui/theme';
import useTheme from '@datawallet/ui/use-theme';
import Container from '@datawallet/ui/components/request/container';
import Wait from '@datawallet/ui/screens/request/wait';
import Home from './screens/request/home';
import Existing from './screens/request/existing';
import RequestForm from './screens/request/request-form';
import ConfirmIdentity from './screens/request/confirm-identity';

const App = () => {
  const theme = useTheme(() =>
    Promise.resolve(
      addCustomTheme({
        primary: '#E5B340',
      }),
    ),
  );

  return (
    theme && (
      <BrowserRouter>
        <Container theme={theme}>
          <Route exact path="/" component={Home} />
          <Route path="/existing" component={Existing} />
          <Route path="/request-form" component={RequestForm} />
          <Route path="/confirm-identity" component={ConfirmIdentity} />
          <Route path="/wait" component={Wait} />
        </Container>
      </BrowserRouter>
    )
  );
};

export default App;
