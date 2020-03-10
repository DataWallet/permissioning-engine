import React from 'react';
import {BrowserRouter as Router} from 'react-router-dom';

import '@datawallet/ui/css/base.css';

import App from './app';

export default function Root() {
  return (
    <Router>
      <App />
    </Router>
  );
}
