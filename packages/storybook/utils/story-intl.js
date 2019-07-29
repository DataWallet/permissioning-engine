import React from 'react';
import {IntlProvider} from 'react-intl';

export default function StoryIntl() {
  const s = story => <IntlProvider locale="en-US">{story()}</IntlProvider>;
  s.displayName = 'StoryIntl';
  return s;
}
