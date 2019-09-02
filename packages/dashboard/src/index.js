import React from 'react';
import {render} from 'react-dom';
import {IntlProvider} from 'react-intl';
import {BrowserRouter as Router} from 'react-router-dom';
import {Text} from 'grommet';
import CombinedProvider from './state/combined';

import '@datawallet/ui/css/base.css';

import prepareTranslationsMessages from '@datawallet/intl';
import translations from './translations';

import App from './app';

prepareTranslationsMessages(translations).then(messages => {
  render(
    <Router>
      <IntlProvider
        messages={messages[navigator.language]}
        locale={navigator.language}
        textComponent={Text}
      >
        <CombinedProvider>
          <App />
        </CombinedProvider>
      </IntlProvider>
    </Router>,
    document.getElementById('root'),
  );
});
