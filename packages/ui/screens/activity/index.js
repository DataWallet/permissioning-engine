import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import Content from '../../components/permissioning-app/content';
import FormattedText from '../../components/formatted-text';
import PermissionContainer from '../../components/permissioning-app/permission-container';
import ActivityRecord from './record';

export default function Activity({activities}) {
  return (
    <Content>
      <PermissionContainer
        headerRender={() => (
          <Box pad={{horizontal: 'large'}}>
            <FormattedText
              id="activity.title"
              defaultMessage="Your Activity"
              margin={{bottom: 'medium'}}
              size="2.85em"
              weight="bold"
            />
            <FormattedText
              id="activity.subtitle"
              defaultMessage="We use your data to improve GM services and occasionally share some data with our partners. Choose how we can use your data with the settings below."
              size="large"
              color="dark-2"
            />
          </Box>
        )}
        render={() =>
          activities.map(activity => (
            <ActivityRecord key={activity.id} {...activity} />
          ))
        }
      />
    </Content>
  );
}

Activity.defaultProps = {
  activities: [],
};

Activity.propTypes = {
  activities: PropTypes.arrayOf(PropTypes.shape(ActivityRecord.propTypes)),
};
