import React from 'react';
import {render} from 'react-dom';
import {IntlProvider} from 'react-intl';
import {BrowserRouter as Router} from 'react-router-dom';
import {Text} from 'grommet';
import * as ReactErrorOverlay from 'react-error-overlay';

import '@datawallet/ui/css/base.css';
import '@datawallet/ui/css/dashboard.css';

import prepareTranslationsMessages from '@datawallet/intl';
import translations from './translations';

import CombinedProvider from './state/combined';
import App from './app';

class DebugApp extends React.Component {
  componentDidMount() {
    ReactErrorOverlay.startReportingRuntimeErrors({
      onError: () => {},
    });
  }

  componentWillUnmount() {
    ReactErrorOverlay.stopReportingRuntimeErrors();
  }

  componentDidCatch(err) {
    ReactErrorOverlay.reportRuntimeError(err);
  }

  render() {
    const {messages} = this.props;

    return (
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
      </Router>
    );
  }
}

prepareTranslationsMessages(translations).then(messages => {
  render(<DebugApp messages={messages} />, document.getElementById('root'));
});
