import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import {STATUS_MAP} from './constants';
import FormattedText from '../../components/formatted-text';
import StatusTag from '../../components/permissioning-app/status-tag';

export default function RequestHeader({requestDate, statusDate, status}) {
  const { background, statusColor, statusText, statusDescription, descriptionColor, icon, translationId } = STATUS_MAP[status];
  return (
    <Box>
      <Box direction="row" justify="between">
        <FormattedText id="requests-header.title" defaultMessage="Data lookup" weight="bold" size="xlarge" margin={{bottom: "small"}} />
        <StatusTag background={background} icon={icon} statusColor={statusColor} statusText={statusText} />
      </Box>
      <Box gap="small" direction="row">
        <FormattedText id="requests-header.requested" defaultMessage="Requested" color="dark-2" />
        <Text color="dark-2">{requestDate}</Text>
      </Box>
      <Box direction="row" gap="small">
        <FormattedText id={`requests-header.${translationId}`} defaultMessage={statusDescription} color={descriptionColor || background} />
        {statusDate && <Text color={descriptionColor || background}>{statusDate}</Text>}
      </Box>
    </Box>
  );
}

RequestHeader.defaultProps = {
  statusDate: null
}

RequestHeader.propTypes = {
  requestDate: PropTypes.string.isRequired,
  status: PropTypes.string.isRequired,
  statusDate: PropTypes.string,
}
