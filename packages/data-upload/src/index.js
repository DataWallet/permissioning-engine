import React from 'react';
import {IntlProvider} from 'react-intl';
import {BrowserRouter as Router} from 'react-router-dom';
import {Text} from 'grommet';

import '@datawallet/ui/css/base.css';

import CombinedProvider from './state/combined';
import App from './app';

export default function Root({messages}) {
  return (
    <Router>
      <IntlProvider
        messages={messages[navigator.language]}
        locale={navigator.language}
        textComponent={Text}
        onError={() => {}}
      >
        <CombinedProvider>
          <App />
        </CombinedProvider>
      </IntlProvider>
    </Router>
  );
}
