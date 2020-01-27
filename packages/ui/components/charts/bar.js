import React, {useContext} from 'react';
import PropTypes from 'prop-types';
import {
  ResponsiveContainer,
  BarChart as RechartBarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import {Box, Text, ThemeContext} from 'grommet';

const CustomToolTip = ({payload}) => {
  const data = {};
  if (payload && payload.length > 0) {
    data.count = payload[0].payload.count;
    data.daysUntilDue = payload[0].payload.daysUntilDue;
  }
  return (
    <Box>
      <Box pad="medium" background="#1a1a1a" round="small" align="center">
        <Text color="light-1">{data.count}</Text>
        <Text color="dark-2">
          {Math.abs(data.daysUntilDue)}{' '}
          {data.daysUntilDue > 0 ? 'Days until due' : 'Days overdue'}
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

const createGradient = (value, primaryColor) => {
  switch (value) {
    case 0:
      return '#ff8c0b';
    case -1:
      return '#ff7b09';
    case -2:
      return '#ff680c';
    case -3:
      return '#ff550d';
    case -4:
      return '#ff2d07';
    default:
      return primaryColor;
  }
};
const renderLegend = () => {
  return (
    <Box align="center">
      <Text weight={500}>Days until due</Text>
    </Box>
  );
};
export default function BarChart({data}) {
  const {global: globalTheme} = useContext(ThemeContext);
  return (
    <ResponsiveContainer width="99%" height="100%">
      <RechartBarChart
        data={data}
        margin={{
          top: 0,
          right: 0,
          left: 0,
          bottom: 0,
        }}
      >
        <CartesianGrid vertical={false} stroke="#f1f1f5" />
        <XAxis
          domain={[-5, 45]}
          ticks={[0, 5, 10, 15, 20, 25, 30, 35, 40, 45]}
          axisLine={false}
          tickLine={false}
          dataKey="daysUntilDue"
          type="number"
          allowDataOverflow
          reversed
        />
        <YAxis
          allowDataOverflow
          dataKey="count"
          type="number"
          domain={[0.5, 'dataMax']}
          tickFormatter={x => (x < 1 ? 0 : x)}
          scale="log"
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<CustomToolTip />} />
        <Legend content={renderLegend} />
        <Bar dataKey="count" fill="#8884d8">
          {data.map(entry => (
            <Cell
              key={`cell-${entry.daysUntilDue}`}
              fill={createGradient(
                entry.daysUntilDue,
                globalTheme.colors.primary,
              )}
            />
          ))}
        </Bar>
      </RechartBarChart>
    </ResponsiveContainer>
  );
}

BarChart.propTypes = {
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
};
