import React from 'react';
import {IntlProvider} from 'react-intl';

export default function StoryIntl(messages) {
  const s = story => (
    <IntlProvider locale="en-US" messages={messages}>
      {story()}
    </IntlProvider>
  );
  s.displayName = 'StoryIntl';
  return s;
}
