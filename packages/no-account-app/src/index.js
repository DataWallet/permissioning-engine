import React from 'react';
import {render} from 'react-dom';
import {BrowserRouter as Router} from 'react-router-dom';
import {IntlProvider} from 'react-intl';

import '@datawallet/ui/css/base.css';

import {isLive} from '@datawallet/constants/environment';
import prepareTranslationsMessages from '@datawallet/intl';
import translations from './translations';

import App from './app';
import Theme from './state/theme';
import Company from './state/company';

const {searchParams} = new URL(window.location.href);
const hidden = searchParams.get('hidden');

// Monkey patch React intl warnings for now, until we have the json for the missing ids
/* eslint-disable no-console */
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

export default function Root({messages}) {
  return (
    <Router>
      <IntlProvider
        messages={messages[navigator.language]}
        locale={navigator.language}
        onError={() => {}}
      >
        <Company.Provider>
          <Theme.Provider>
            <App />
          </Theme.Provider>
        </Company.Provider>
      </IntlProvider>
    </Router>
  );
}

prepareTranslationsMessages(translations).then(messages => {
  if (hidden) {
    return;
  }

  render(<Root messages={messages} />, document.getElementById('root'));
});
