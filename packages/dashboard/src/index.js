import React from 'react';
import {IntlProvider} from 'react-intl';
import {BrowserRouter as Router} from 'react-router-dom';
import {isLive} from '@datawallet/constants/environment';
import {Text} from 'grommet';

import '@datawallet/ui/css/base.css';

import CombinedProvider from './state/combined';
import App from './app';

// Monkey patch React intl warnings for now, until we have the json for the missing ids
/*  eslint-disable no-console */
if (!isLive) {
  const originalConsoleError = console.error;
  if (console.error === originalConsoleError) {
    console.error = (...args) => {
      if (args[0].indexOf('[React Intl] Missing message:') === 0) {
        return;
      }
      originalConsoleError.call(console, ...args);
    };
  }
}
/*  eslint-enable no-console */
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
