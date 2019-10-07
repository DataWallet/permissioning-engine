import React from 'react';
import {render} from 'react-dom';

import prepareTranslationsMessages from '@datawallet/intl';
import translations from './translations';

import Root from '.';

prepareTranslationsMessages(translations).then(messages => {
  render(<Root messages={messages} />, document.getElementById('root'));
});
