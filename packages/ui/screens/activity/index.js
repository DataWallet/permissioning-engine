import React from 'react';
import PropTypes from 'prop-types';
import {Box} from 'grommet';
import RoundedBox from '../../components/rounded-box';
import Content from '../../components/permissioning-app/content';
import FormattedText from '../../components/formatted-text';
import ActivityRecord from './record';
import Button from '../../components/button';

const keys = ['action', 'dataPointGroups', 'useCase', 'status', 'txHash'];

const buildCsv = activity => {
  const headers = keys.map(a => `"${a}"`).join(',');
  const getValues = record =>
    keys.map(h => {
      console.log(h, record[h]);
      if (Array.isArray(record[h]) && record[h].length === 0) {
        return null;
      }

      return record[h] ? JSON.stringify(record[h]) : null;
    });

  const csv = activity.reduce((accum, cur) => {
    return `${accum}
${getValues(cur)}`;
  }, headers);
  return csv;
};

const downloadActivity = activity => {
  const csv = buildCsv(activity);

  const blob = new Blob([csv], {type: 'text/csv'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'DatawalletActivityDownload.csv';
  a.click();
};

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
      {/* <ButtonContainer width="15em"> */}
      <Button
        primary
        onClick={() => downloadActivity(activities)}
        reverseIcon
        label={
          <FormattedText
            id="email.btn.outlook"
            defaultMessage="Download activity data"
            color="light-1"
          />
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
