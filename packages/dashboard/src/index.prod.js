import React from 'react';
import {render} from 'react-dom';

import prepareTranslationsMessages from '@datawallet/intl';
import translations from './translations';

import Root from '.';

const {searchParams} = new URL(window.location.href);
const hidden = searchParams.get('hidden');

prepareTranslationsMessages(translations).then(messages => {
  if (hidden) {
    return;
  }
  render(<Root messages={messages} />, document.getElementById('root'));
});
