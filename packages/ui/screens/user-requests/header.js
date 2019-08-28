import React, {useState} from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import {Box, Text, Button} from 'grommet';
import {ACTION_NOUNS} from '@datawallet/constants/cosmos';
import {STATUS_MAP} from './constants';
import FormattedText from '../../components/formatted-text';
import StatusTag from '../../components/permissioning-app/status-tag';

const Badge = styled(Button)`
  cursor: unset;
  > span {
    /*
      idk why it needs to be 18px to be perfectly centered
      maybe capital letters?
    */
    line-height: 18px;
  }
`;

export default function RequestHeader({
  requestedTs,
  doneTs,
  status,
  action,
  dataPointGroups,
}) {
  const {
    background,
    statusColor,
    statusText,
    statusDescription,
    descriptionColor,
    translationId,
    icon,
  } = STATUS_MAP[status];
  const [showMore, setShowMore] = useState(false);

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
          values={{action: ACTION_NOUNS[action]}}
          color={descriptionColor || background}
        />
        {doneTs && (
          <Text color={descriptionColor || background}>
            {new Date(doneTs).toLocaleString()}
          </Text>
        )}
      </Box>
      <Box
        direction="row"
        pad={{top: 'medium'}}
        flex={{grow: 1}}
        wrap
        gap="small"
      >
        {dataPointGroups.slice(0, showMore ? Infinity : 3).map(entry => (
          <Box
            key={entry.id}
            align="center"
            justify="center"
            flex={{shrink: 0}}
            margin={{bottom: 'small'}}
            background="light-2"
            round="medium"
          >
            <Badge
              label={
                <Text color="dark-2" size="small" weight={400}>
                  {entry.name}
                </Text>
              }
            />
          </Box>
        ))}
        {dataPointGroups.length > 3 && (
          <Box margin={{top: 'xsmall'}}>
            <Badge
              plain
              onClick={() => setShowMore(!showMore)}
              label={
                <Text color="primary" size="small">
                  {showMore ? 'Show less' : 'Show more'}
                </Text>
              }
            />
          </Box>
        )}
      </Box>
    </Box>
  );
}

RequestHeader.defaultProps = {
  doneTs: null,
  dataPointGroups: [],
};

RequestHeader.propTypes = {
  requestedTs: PropTypes.string.isRequired,
  status: PropTypes.string.isRequired,
  action: PropTypes.string.isRequired,
  doneTs: PropTypes.string,
  dataPointGroups: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      name: PropTypes.string,
      description: PropTypes.string,
    }),
  ),
};
