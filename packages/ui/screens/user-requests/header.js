import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import {ACTION_NOUNS} from '@datawallet/constants/cosmos';
import {STATUS_MAP} from './constants';
import FormattedText from '../../components/formatted-text';
import StatusTag from '../../components/permissioning-app/status-tag';

export default function RequestHeader({requestedTs, doneTs, status, action}) {
  const {
    background,
    statusColor,
    statusText,
    statusDescription,
    descriptionColor,
    translationId,
    icon,
  } = STATUS_MAP[status];
  return (
    <Box>
      <Box direction="row" justify="between">
        <FormattedText
          id="requests-header.title"
          defaultMessage={`Data ${ACTION_NOUNS[action]}`}
          weight={500}
          size="xlarge"
          margin={{bottom: 'small'}}
        />
        <StatusTag
          background={background}
          icon={icon}
          statusColor={statusColor}
          statusText={statusText}
        />
      </Box>
      <Box gap="small" direction="row">
        <FormattedText
          id="requests-header.requested"
          defaultMessage="Requested"
          color="dark-2"
        />
        <Text color="dark-2">{new Date(requestedTs).toLocaleString()}</Text>
      </Box>
      <Box direction="row" gap="small">
        <FormattedText
          id={`requests-header.${translationId}`}
          defaultMessage={statusDescription}
          color={descriptionColor || background}
        />
        {doneTs && (
          <Text color={descriptionColor || background}>
            {new Date(doneTs).toLocaleString()}
          </Text>
        )}
      </Box>
    </Box>
  );
}

RequestHeader.defaultProps = {
  doneTs: null,
};

RequestHeader.propTypes = {
  requestedTs: PropTypes.string.isRequired,
  status: PropTypes.string.isRequired,
  action: PropTypes.string.isRequired,
  doneTs: PropTypes.string,
};
