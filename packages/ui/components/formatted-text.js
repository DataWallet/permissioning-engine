import React from 'react';
import {string, objectOf} from 'prop-types';
import {Text} from 'grommet';
import {FormattedMessage} from 'react-intl';

export default function FormattedText({
  id,
  description = null,
  defaultMessage = null,
  values = undefined,
  ...textProps
}) {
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
