import React from 'react';
import {render} from 'react-dom';
import * as ReactErrorOverlay from 'react-error-overlay';

import prepareTranslationsMessages from '@datawallet/intl';
import translations from './translations';

import Root from '.';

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

    return <Root messages={messages} />;
  }
}

prepareTranslationsMessages(translations).then(messages => {
  render(<DebugApp messages={messages} />, document.getElementById('root'));
});
