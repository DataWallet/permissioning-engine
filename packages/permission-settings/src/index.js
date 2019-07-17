import React from 'react';
import {render} from 'react-dom';
import {IntlProvider} from 'react-intl';
import {BrowserRouter as Router} from 'react-router-dom';
import {Grommet, Text} from 'grommet';

import theme from '@datawallet/ui/theme/dark';
// import 'sanitize.css';

import prepareTranslationsMessages from '@datawallet/intl';
import translations from './translations';

import App from './app';

prepareTranslationsMessages(translations).then(messages => {
  render(
    <Grommet theme={theme()} full>
      <IntlProvider
        messages={messages[navigator.language]}
        locale={navigator.language}
        textComponent={Text}
      >
        <Router>
          <App />
        </Router>
      </IntlProvider>
    </Grommet>,
    document.getElementById('root'),
  );
});
