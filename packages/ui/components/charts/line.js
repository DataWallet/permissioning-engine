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
import isEqual from 'lodash/isEqual';

const DEFAULT_PRECISION = 'MMM dd';

const CustomToolTip = ({payload, precision}) => {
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
          {data.createdAt &&
            format(
              new Date(data.createdAt),
              precision !== DEFAULT_PRECISION
                ? `${DEFAULT_PRECISION} ${precision}`
                : precision,
            )}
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
  precision: PropTypes.string.isRequired,
};

function LineChart({data, color, precision, minValue}) {
  const now = Date.now();
  const boundedData = data.slice();
  const minValueTruncated = format(new Date(minValue), precision);
  const nowTruncated = format(new Date(now), precision);
  if (!data.length) {
    boundedData.push(
      {count: 0, createdAt: minValue},
      {count: 0, createdAt: now},
    );
  } else {
    if (minValue && boundedData[0]) {
      const firstValueTruncated = format(
        new Date(boundedData[0].createdAt),
        precision,
      );
      if (firstValueTruncated !== minValueTruncated) {
        boundedData.unshift({count: 0, createdAt: minValue});
      }
    }
    if (boundedData.length > 1) {
      const lastValueTruncated = format(
        new Date(boundedData[boundedData.length - 1].createdAt),
        precision,
      );
      if (lastValueTruncated !== nowTruncated) {
        boundedData.push({count: 0, createdAt: now});
      }
    }
  }

  return (
    <ResponsiveContainer width="99%" height="100%">
      <RechartLineChart
        data={boundedData}
        margin={{
          top: 10,
          right: 10,
          left: -20,
          bottom: 0,
        }}
      >
        <XAxis
          tickFormatter={tick =>
            format(tick ? new Date(tick) : new Date(), precision)
          }
          tickCount={3}
          tickLine={false}
          axisLine={false}
          dataKey="createdAt"
          allowDataOverflow
          domain={['dataMin', 'dataMax']}
        />
        <YAxis tick={false} tickLine={false} axisLine={false} dataKey="count" />
        <Tooltip
          coordinate={{y: -350, x: -350}}
          content={<CustomToolTip precision={precision} />}
        />
        <Line dataKey="count" dot={false} type="monotone" stroke={color} />
      </RechartLineChart>
    </ResponsiveContainer>
  );
}

LineChart.defaultProps = {
  precision: DEFAULT_PRECISION,
  minValue: 'dataMin',
};

LineChart.propTypes = {
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  color: PropTypes.string.isRequired,
  precision: PropTypes.string,
  minValue: PropTypes.number,
};

export default class PureLineChart extends React.Component {
  shouldComponentUpdate(nextProps) {
    const {data} = this.props;
    return !isEqual(data, nextProps.data);
  }

  render() {
    return <LineChart {...this.props} />;
  }
}

PureLineChart.propTypes = LineChart.propTypes;
