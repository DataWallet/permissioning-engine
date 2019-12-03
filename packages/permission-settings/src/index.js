import React from 'react';
import {render} from 'react-dom';
import {IntlProvider} from 'react-intl';
import {BrowserRouter as Router} from 'react-router-dom';
import {Text} from 'grommet';

import '@datawallet/ui/css/base.css';

import prepareTranslationsMessages from '@datawallet/intl';
import translations from './translations';
import CombinedProvider from './state/combined';

import App from './app';

const {searchParams} = new URL(window.location.href);
const hidden = searchParams.get('hidden');

prepareTranslationsMessages(translations).then(messages => {
  if (hidden) {
    return;
  }

  render(
    <IntlProvider
      messages={messages[navigator.language]}
      locale={navigator.language}
      textComponent={Text}
      onError={() => {}}
    >
      <Router>
        <CombinedProvider>
          <App />
        </CombinedProvider>
      </Router>
    </IntlProvider>,
    document.getElementById('root'),
  );
});
