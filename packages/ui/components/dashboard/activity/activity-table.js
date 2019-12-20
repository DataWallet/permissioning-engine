import React from 'react';
import PropTypes from 'prop-types';
import {
  Box,
  Table,
  TableHeader,
  TableRow,
  TableBody,
  InfiniteScroll,
  Link,
  Text,
} from 'grommet';
import styled from 'styled-components';
import ActivityHeader from './activity-header';
import ActivityRow from './activity-row';

const ActivityTableBody = styled(TableBody)`
  ${ActivityRow}:nth-child(odd) {
    background-color: ${props => props.theme.global.colors['light-1']};
  }
  ${ActivityRow}:nth-child(even) {
    background-color: ${props => props.theme.global.colors['light-2']};
  }
`;

export default class ActivityTable extends React.Component {
  shouldComponentUpdate(nextProps) {
    const {desc, sort, activity} = this.props;
    return (
      nextProps.desc !== desc ||
      nextProps.sort !== sort ||
      nextProps.activity !== activity
    );
  }

  render() {
    const {
      onHeaderClick,
      desc,
      sort,
      activity,
      onMore,
      step,
      blockchainUrl,
    } = this.props;
    return (
      <Box height="100%" overflow={{vertical: 'scroll'}}>
        <Table>
          <TableHeader>
            <TableRow>
              <ActivityHeader
                name="userId"
                displayName="User ID"
                onClick={onHeaderClick}
                sort={sort}
                desc={desc}
              />
              <ActivityHeader
                name="createdAt"
                displayName="Date Created"
                onClick={onHeaderClick}
                sort={sort}
                desc={desc}
              />
              <ActivityHeader name="action" displayName="Action" />
              <ActivityHeader
                name="updatedAt"
                displayName="Updated At"
                onClick={onHeaderClick}
                sort={sort}
                desc={desc}
              />
              <ActivityHeader name="error" displayName="Error" />
              <ActivityHeader name="txHash" displayName="TX Hash" />
            </TableRow>
          </TableHeader>
          <ActivityTableBody>
            <InfiniteScroll items={activity} onMore={onMore} step={step}>
              {a => {
                const date = new Date(a.createdAt).toLocaleString();
                const TxHashLink = (
                  <Link to={`${blockchainUrl}/transaction/${a.txHash}`}>
                    <Text color="primary" size="large">
                      {a.txHash}
                    </Text>
                  </Link>
                );

                if (a.useCaseId && a.optIn !== undefined) {
                  return (
                    <ActivityRow
                      key={a.correlationId}
                      columns={[
                        a.userId,
                        date,
                        `${a.optIn ? 'opted into' : 'opted out of'} use case ${
                          a.useCaseId
                        }`,
                        a.updatedAt,
                        a.error,
                        <TxHashLink />,
                      ]}
                    />
                  );
                }

                if (a.dataPointGroupIds) {
                  return (
                    <ActivityRow
                      key={a.correlationId}
                      columns={[
                        a.userId,
                        date,
                        `requested to ${a.action} ${a.dataPointGroupIds.length} data points`,
                        a.updatedAt,
                        a.error,
                        <TxHashLink />,
                      ]}
                    />
                  );
                }

                return (
                  <ActivityRow
                    key={a.correlationId}
                    columns={[
                      a.userId,
                      date,
                      `requested a lookup of their data`,
                      a.updatedAt,
                      a.error,
                      <TxHashLink />,
                    ]}
                  />
                );
              }}
            </InfiniteScroll>
          </ActivityTableBody>
        </Table>
      </Box>
    );
  }
}

ActivityTable.propTypes = {
  onHeaderClick: PropTypes.func.isRequired,
  sort: PropTypes.string.isRequired,
  desc: PropTypes.bool.isRequired,
  activity: PropTypes.arrayOf(
    PropTypes.shape({
      correlationId: PropTypes.string,
      userId: PropTypes.string,
      createdAt: PropTypes.string,
    }),
  ).isRequired,
  onMore: PropTypes.func.isRequired,
  step: PropTypes.number.isRequired,
};
