import React from 'react';
import {IntlProvider} from 'react-intl';
import {BrowserRouter as Router} from 'react-router-dom';

import '@datawallet/ui/css/base.css';

import CombinedProvider from './state/combined';
import App from './app';

export default function Root({messages}) {
  return (
    <Router>
      <IntlProvider
        messages={messages[navigator.language]}
        locale={navigator.language}
        onError={() => {}}
      >
        <CombinedProvider>
          <App />
        </CombinedProvider>
      </IntlProvider>
    </Router>
  );
}
