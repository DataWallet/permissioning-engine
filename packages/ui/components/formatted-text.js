import React from 'react';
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

FormattedText.propTypes = {
  ...FormattedMessage.propTypes,
  ...Text.propTypes,
};
