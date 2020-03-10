import React, {useContext} from 'react';
import PropTypes from 'prop-types';
import isEqual from 'lodash/isEqual';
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
  if (data.count === 0) {
    return null;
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

const findByDaysUntilDue = (days, arr) =>
  arr.find(x => x.daysUntilDue === days);

function BarChart({data}) {
  const {global: globalTheme} = useContext(ThemeContext);
  const dataWithoutHoles = [];

  const domain = [-5, 45];
  let i = domain[0] + 1;
  while (i <= domain[1]) {
    dataWithoutHoles.push(
      findByDaysUntilDue(i, data) || {daysUntilDue: i, count: 0},
    );
    i += 1;
  }
  const barCount = dataWithoutHoles.length;
  const barGap = 4;
  const barSize = (barCount + barGap * (barCount - 1)) / barCount;

  return (
    <ResponsiveContainer width="99%" height="100%">
      <RechartBarChart
        data={dataWithoutHoles}
        margin={{
          top: 0,
          right: 0,
          left: 0,
          bottom: 0,
        }}
      >
        <CartesianGrid vertical={false} stroke="#f1f1f5" />
        <XAxis
          domain={domain}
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
          tickFormatter={x => (x < 1 ? '' : x)}
          scale="linear"
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={<CustomToolTip />} />
        <Legend content={renderLegend} />
        <Bar dataKey="count" barSize={barSize} barGap={barGap}>
          {dataWithoutHoles.map(entry => (
            <Cell
              key={`cell-${entry.daysUntilDue}`}
              fill={createGradient(
                entry.daysUntilDue,
                globalTheme.colors['accent-1'],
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

export default class PureBarChart extends React.Component {
  shouldComponentUpdate(nextProps) {
    const {data} = this.props;
    return !isEqual(data, nextProps.data);
  }

  render() {
    const {data} = this.props;
    return <BarChart data={data} />;
  }
}

PureBarChart.propTypes = BarChart.propTypes;
