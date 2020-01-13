import React from 'react';
import {BrowserRouter as Router} from 'react-router-dom';
import {IntlProvider} from 'react-intl';

import '@datawallet/ui/css/base.css';

import App from './app';
import Theme from './state/theme';
import Company from './state/company';

export default function Root({messages}) {
  const locales = navigator.languages.map(x => x.substring(0, 2));
  const locale = locales.find(l => Object.keys(messages).includes(l));

  return (
    <Router>
      <IntlProvider
        messages={messages[locale]}
        defaultLocale="en"
        locale={locale}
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
