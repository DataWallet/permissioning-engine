import React from 'react';
import {Box} from 'grommet';
import PropTypes from 'prop-types';
import FormattedText from '../formatted-text';

export default function StatusTag({background, icon, statusText, statusColor}) {
  return (
    <Box
      background={background}
      width="10em"
      height="2.5em"
      justify="center"
      align="center"
      round="medium"
      direction="row"
      gap="small"
      flex={{srhink: 0}}
    >
      {icon}
      <FormattedText
        id="requests.status"
        defaultMessage={statusText}
        color={statusColor}
      />
    </Box>
  );
}

StatusTag.defaultProps = {
  icon: null,
};

StatusTag.propTypes = {
  background: PropTypes.string.isRequired,
  icon: PropTypes.node,
  statusText: PropTypes.string.isRequired,
  statusColor: PropTypes.string.isRequired,
};
