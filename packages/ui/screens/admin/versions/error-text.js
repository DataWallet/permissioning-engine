import React, {Children} from 'react';
import {Text} from 'grommet';

// eslint-disable-next-line react/prop-types
const ErrorText = ({children}) =>
  Children.count(children || null) ? (
    <Text
      wordBreak="break-all"
      weight={500}
      size="large"
      color="alert"
      margin={{top: 'small'}}
    >
      {children}
    </Text>
  ) : null;

ErrorText.defaultProps = {
  children: null,
};

export default ErrorText;
