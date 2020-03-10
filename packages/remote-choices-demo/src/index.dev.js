import React from 'react';
import {render} from 'react-dom';
import * as ReactErrorOverlay from 'react-error-overlay';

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
    return <Root />;
  }
}

render(<DebugApp />, document.getElementById('root'));
