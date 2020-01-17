import React from 'react';
import PropTypes from 'prop-types';
import {Box, Table, TableHeader, TableRow, TableBody} from 'grommet';
import styled from 'styled-components';
import ActivityHeader from './activity-header';
import ActivityRow from './activity-row';

const ActivityTableBody = styled(TableBody)`
  ${ActivityRow} {
    border-top: 1px solid ${props => props.theme.global.colors['light-3']};
  }
`;

export default class ActivityTable extends React.PureComponent {
  render() {
    const {activity} = this.props;
    const columns = [
      {name: 'type', displayName: 'Type'},
      {name: 'userId', displayName: 'User ID'},
      {name: 'status', displayName: 'Status'},
      {name: 'updatedAt', displayName: 'Updated'},
      {name: 'dueDate', displayName: 'Due in'},
    ];

    return (
      <Box height="100%" overflow={{vertical: 'scroll'}} width="100%">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map(({name, displayName}) => (
                <ActivityHeader
                  name={name}
                  displayName={displayName}
                  key={name}
                />
              ))}
            </TableRow>
          </TableHeader>
          <ActivityTableBody>
            {activity.map(a => {
              return (
                <ActivityRow
                  key={a.correlationId}
                  userId={a.userId}
                  action={a.action}
                  status={a.status}
                  updatedAt={a.updatedAt}
                  createdAt={a.createdAt}
                  optIn={a.optIn}
                />
              );
            })}
          </ActivityTableBody>
        </Table>
      </Box>
    );
  }
}

ActivityTable.propTypes = {
  activity: PropTypes.arrayOf(
    PropTypes.shape({
      correlationId: PropTypes.string,
      userId: PropTypes.string,
      createdAt: PropTypes.string,
    }),
  ).isRequired,
};
