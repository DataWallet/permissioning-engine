import React from 'react';
import {string, objectOf} from 'prop-types';
import {Text} from 'grommet';
import {FormattedMessage} from 'react-intl';
import {isDev} from '@datawallet/constants/environment';
import {error} from '@datawallet/common/browser/dw-log';

const logged = {};
function logOnce(id, ...args) {
  if (logged[id]) {
    return;
  }
  logged[id] = true;
  error(...args);
}

let translationIds;
if (isDev) {
  const {port} = window.location;
  let translations;
  if (port === '1234') {
    // eslint-disable-next-line global-require
    translations = require('../../permission-settings/src/translations/en.json');
  } else if (port === '1235') {
    // eslint-disable-next-line global-require
    translations = require('../../dashboard/src/translations/en.json');
  } else if (port === '1236') {
    // eslint-disable-next-line global-require
    translations = require('../../no-account-app/src/translations/en.json');
  } else if (port === '1237') {
    // eslint-disable-next-line global-require
    translations = require('../../data-upload/src/translations/en.json');
  } else {
    logOnce(
      '',
      `Couldn't find which front-end is being served, and thus couldnt get the translations ids`,
    );
  }
  if (translations) {
    translationIds = Object.keys(translations);
  }
}

export default function FormattedText({
  id,
  description = null,
  defaultMessage = null,
  values = undefined,
  ...textProps
}) {
  if (isDev) {
    if (translationIds && !translationIds.includes(id)) {
      logOnce(id, `Translations don't include an id=${id}`);
    }
  }

  return (
    <FormattedMessage
      id={id}
      defaultMessage={defaultMessage}
      description={description}
      values={values}
    >
      {txt => <Text {...textProps}>{txt}</Text>}
    </FormattedMessage>
  );
}

FormattedText.defaultProps = {
  description: '',
  defaultMessage: '',
  values: {},
};

FormattedText.propTypes = {
  id: string.isRequired,
  description: string,
  defaultMessage: string,
  values: objectOf(string),
  ...Text.propTypes,
};
