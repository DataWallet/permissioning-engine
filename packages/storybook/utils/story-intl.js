import React from 'react';
import {IntlProvider} from 'react-intl';

export default function StoryIntl(messages, locale = 'en-US') {
  const s = story => (
    <IntlProvider locale={locale} messages={messages}>
      {story()}
    </IntlProvider>
  );
  s.displayName = 'StoryIntl';
  return s;
}
