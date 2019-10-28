import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import RoundedBox from '../../components/rounded-box';
import Content from '../../components/permissioning-app/content';
import FormattedText from '../../components/formatted-text';
import ActivityRecord from './record';

export default function Activity({activities}) {
  return (
    <Content>
      <RoundedBox
        headerRender={() => (
          <Box pad={{horizontal: 'large'}}>
            <FormattedText
              id="activity.title"
              defaultMessage="Your Activity"
              margin={{bottom: 'small'}}
              size="xxlarge"
              weight={500}
            />
            <FormattedText
              id="activity.subtitle"
              defaultMessage="Includes your data use settings, data sharing, data download and deletion requests."
              size="large"
              color="dark-2"
            />
          </Box>
        )}
        render={() =>
          activities.map((activity, i) => (
            <ActivityRecord
              key={activity.id}
              isLast={i === activities.length - 1}
              {...activity}
            />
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
