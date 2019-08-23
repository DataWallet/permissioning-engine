import React from 'react';
import {render} from 'react-dom';
import {IntlProvider} from 'react-intl';
import {BrowserRouter} from 'react-router-dom';

import '@datawallet/ui/css/base.css';

import prepareTranslationsMessages from '@datawallet/intl';
import translations from './translations';

import App from './app';

prepareTranslationsMessages(translations).then(messages => {
  render(
    <BrowserRouter>
      <IntlProvider
        messages={messages[navigator.language] || {}}
        locale={navigator.language}
        textComponent={Text}
      >
        <App />
      </IntlProvider>
    </BrowserRouter>,
    document.getElementById('root'),
  );
});
