import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import {NavLink} from 'react-router-dom';
import FormattedText from '../../../components/formatted-text';
import ActivityTable from '../../../components/dashboard/activity/activity-table';
import Button from '../../../components/button';

export default function LatestActivity({activity, explorerURL, loading}) {
  return (
    <Box>
      <Box
        direction="row"
        justify="between"
        align="center"
        border={{side: 'bottom', color: 'light-2'}}
        pad={{horizontal: 'medium', vertical: 'small'}}
      >
        <FormattedText
          id="home.latest-activity-title"
          defaultMessage="Latest Requests"
          size="xlarge"
          weight={500}
        />
        <Button
          plain
          label={
            <NavLink to="/activity">
              <Text color="primary">View all activity</Text>
            </NavLink>
          }
        />
      </Box>
      <Box pad={{bottom: 'medium'}}>
        <ActivityTable
          activity={activity}
          explorerURL={explorerURL}
          loading={loading}
        />
      </Box>
    </Box>
  );
}

LatestActivity.defaultProps = {
  activity: [],
};

LatestActivity.propTypes = {
  activity: PropTypes.arrayOf(PropTypes.object),
  explorerURL: PropTypes.string.isRequired,
  loading: PropTypes.bool.isRequired,
};
