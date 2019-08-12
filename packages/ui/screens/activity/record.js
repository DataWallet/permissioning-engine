import React from 'react';
import {Link} from 'react-router-dom';
import styled from 'styled-components'
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import FormattedText from '../../components/formatted-text';

const PlainLink = styled(Link)`
  text-decoration: none;
`;

const ActivityRecord = ({date, useCase, dataPointGroup, status, txHash, href}) => {
  return (
    <Box
      pad={{horizontal: 'large', vertical: 'large'}}
      border={{side: 'bottom', color: 'light-2'}}
    >
      <Box direction="row">
        <FormattedText
          id="activity-record.status"
          defaultMessage={status}
          margin={{right: 'small'}}
          weight="bold"
          size="large"
        />
        <PlainLink to={href}>
          <Text color="primary" weight="bold" size="large">
            {useCase || dataPointGroup}
          </Text>
        </PlainLink>
      </Box>
      <Text color="dark-2" margin={{top: 'xsmall'}}>
        {date}
      </Text>
      <Text color="dark-2" margin={{top: 'xsmall'}}>
        {txHash}
      </Text>
    </Box>
  );
};

ActivityRecord.defaultProps = {
  dataPointGroup: '',
  useCase: ''
}

ActivityRecord.propTypes = {
  date: PropTypes.string.isRequired,
  href: PropTypes.string.isRequired,
  status: PropTypes.string.isRequired,
  useCase: PropTypes.string,
  dataPointGroup: PropTypes.string,
  txHash: PropTypes.string,
};

ActivityRecord.defaultProps = {
  txHash: 'Not on the blockchain',
};

export default ActivityRecord;
