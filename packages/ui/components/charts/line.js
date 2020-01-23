import React from 'react';
import PropTypes from 'prop-types';
import format from 'date-fns/format';
import {Box, Text} from 'grommet';
import {
  LineChart as RechartLineChart,
  ResponsiveContainer,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';

const CustomToolTip = ({payload}) => {
  const data = {};
  if (payload && payload.length > 0) {
    data.count = payload[0].payload.count;
    data.createdAt = payload[0].payload.createdAt;
  }
  return (
    <Box>
      <Box
        pad={{horizontal: 'medium', vertical: 'small'}}
        background="#1a1a1a"
        round="small"
        align="center"
      >
        <Text color="light-1">{data.count}</Text>
        <Text color="dark-2">
          {data.createdAt && format(new Date(data.createdAt), 'MMM dd')}
        </Text>
      </Box>
    </Box>
  );
};

CustomToolTip.defaultProps = {
  payload: null,
};
CustomToolTip.propTypes = {
  payload: PropTypes.arrayOf(PropTypes.object),
};

export default function LineChart({data, color}) {
  return (
    <ResponsiveContainer width="99%" height="100%">
      <RechartLineChart
        data={data}
        margin={{
          top: 10,
          right: 10,
          left: -20,
          bottom: 0,
        }}
      >
        <XAxis
          tickFormatter={tick =>
            format(new Date(tick || '2021-01-01T23:00:00.000Z'), 'MMM dd')
          }
          tickCount={2}
          tickLine={false}
          axisLine={false}
          dataKey="createdAt"
          allowDataOverflow
          domain={['dataMin', 'dataMax']}
        />
        <YAxis tick={false} tickLine={false} axisLine={false} dataKey="count" />
        <Tooltip coordinate={{y: -350, x: -350}} content={<CustomToolTip />} />
        <Line dataKey="count" dot={false} type="monotone" stroke={color} />
      </RechartLineChart>
    </ResponsiveContainer>
  );
}

LineChart.propTypes = {
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  color: PropTypes.string.isRequired,
};
