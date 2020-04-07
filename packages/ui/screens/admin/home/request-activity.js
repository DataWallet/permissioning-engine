import React from 'react';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import FormattedText from '../../../components/formatted-text';
import BarChart from '../../../components/charts/bar';

export default function RequestActivity({
  averageResolveTime,
  formattedData,
  rawData,
}) {
  let averageResolveTimeString;
  if (averageResolveTime == null || Number.isNaN(averageResolveTime)) {
    averageResolveTimeString = 'N/A';
  } else {
    const rounded = Math.round(averageResolveTime);
    if (rounded <= 1) {
      averageResolveTimeString = '≤ 1 day';
    } else {
      averageResolveTimeString = `${rounded} days`;
    }
  }

  return (
    <Box width="100%">
      <Box
        direction="row"
        justify="between"
        border={{side: 'bottom', color: 'light-2'}}
        pad={{horizontal: 'medium', vertical: 'medium'}}
      >
        <FormattedText
          id="home.request-activity-title"
          defaultMessage="Request Activity"
          size="xlarge"
          weight={500}
        />
      </Box>
      <Box width="100%" direction="row" gap="small">
        <Box
          width="70%"
          height="300px"
          border={{side: 'right', color: 'light-2'}}
          pad={{vertical: 'large'}}
        >
          {!formattedData || formattedData.length === 0 ? (
            <Box fill justify="center" align="center">
              <FormattedText
                color="dark-2"
                size="xlarge"
                id="home.request-activity-no-pending-requests"
                defaultMessage="There are no outstanding requests."
              />
            </Box>
          ) : (
            <BarChart data={formattedData} />
          )}
        </Box>
        <Box direction="column" width="30%">
          <Box
            pad={{top: 'large', bottom: 'medium', horizontal: 'medium'}}
            border={{side: 'bottom', color: 'light-2'}}
          >
            <FormattedText
              id="home.request-activity-resolve-time"
              defaultMessage="Average resolve time"
              weight={400}
            />
            <Text
              margin={{bottom: 'small'}}
              size="32px"
              color="primary"
              weight={400}
            >
              {averageResolveTimeString}
            </Text>
            <FormattedText
              id="home.request-activity-average"
              defaultMessage="Average over previous 30 days"
              size="small"
              weight={400}
              color="dark-2"
            />
          </Box>
          <Box pad={{top: 'medium', horizontal: 'medium'}}>
            <FormattedText
              id="home.request-activity-over-due"
              defaultMessage="Total overdue requests"
              weight={400}
            />
            <Text size="32px" color="#ff8c0a" weight={400}>
              {rawData
                .filter(d => d.daysUntilDue < 0)
                .reduce((sum, {count}) => sum + count, 0)}
            </Text>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

RequestActivity.defaultProps = {
  averageResolveTime: null,
  formattedData: [],
  rawData: [],
};

RequestActivity.propTypes = {
  averageResolveTime: PropTypes.number,
  formattedData: PropTypes.arrayOf(PropTypes.object),
  rawData: PropTypes.arrayOf(PropTypes.object),
};
