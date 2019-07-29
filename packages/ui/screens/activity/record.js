import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import FormattedText from '../../components/formatted-text';

const ActivityRecord = ({date, useCase, status}) => {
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
        <Text color="primary" weight="bold" size="large">
          {useCase}
        </Text>
      </Box>
      <Text color="dark-2" margin={{top: 'xsmall'}}>
        {date}
      </Text>
    </Box>
  );
};

ActivityRecord.propTypes = {
  date: PropTypes.string.isRequired,
  status: PropTypes.string.isRequired,
  useCase: PropTypes.string.isRequired,
};

export default ActivityRecord;
