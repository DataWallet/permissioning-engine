import React from 'react';
import {BrowserRouter as Router} from 'react-router-dom';
import {IntlProvider} from 'react-intl';
import {SUPPORTED_LOCALES, DEFAULT_LOCALE} from '@datawallet/intl';
import Intl from '@datawallet/intl/lib/state';

import '@datawallet/ui/css/base.css';

import App from './app';
import Theme from './state/theme';
import Company from './state/company';
import Onboarding from './state/onboarding';

function IntlApp({defaultMessages}) {
  const {messages} = Intl.useContainer();
  const locales = navigator.languages.map(x => x.substring(0, 2));
  const locale = locales.find(l => SUPPORTED_LOCALES.includes(l));

  return (
    <IntlProvider
      messages={messages[locale] || defaultMessages[locale]}
      defaultLocale={DEFAULT_LOCALE}
      locale={locale}
      onError={() => {}}
    >
      <App />
    </IntlProvider>
  );
}

export default function Root({messages}) {
  return (
    <Router>
      <Intl.Provider>
        <Onboarding.Provider>
          <Company.Provider>
            <Theme.Provider>
              <IntlApp defaultMessages={messages} />
            </Theme.Provider>
          </Company.Provider>
        </Onboarding.Provider>
      </Intl.Provider>
    </Router>
  );
}
