import React from 'react';
import PropTypes from 'prop-types';
import {Box, Table, TableHeader, TableRow, TableBody} from 'grommet';
import styled from 'styled-components';
import ActivityHeader from './activity-header';
import ActivityRow from './activity-row';
import FormattedText from '../../formatted-text';

function ticketUrl(activity) {
  switch (activity.metadata && activity.metadata.serviceName) {
    case 'trello':
      return activity.metadata.ticketUrl;
    case 'salesforce':
      return `https://salesforce.com/todo`;
    default:
      return null;
  }
}

const StyledActivityTable = styled(Table)`
  ${ActivityRow} {
    border-top: 1px solid ${props => props.theme.global.colors['light-3']};
  }
  th {
    text-align: left;
    font-weight: 400;
    position: sticky;
    top: 0;
    background: ${props => props.theme.global.colors['light-1']};
    border-collapse: collapse;
    /* because border-bottom just disappears??? */
    box-shadow: 0 1px 0 0 ${props => props.theme.global.colors['light-3']};
  }
`;

export default class ActivityTable extends React.PureComponent {
  render() {
    const {activity, loading} = this.props;
    const columns = [
      {name: 'type', displayName: 'Type'},
      {name: 'externalId', displayName: 'Ticket ID'},
      {name: 'status', displayName: 'Status'},
      {name: 'updatedAt', displayName: 'Updated'},
      {name: 'statusInformation', displayName: 'Status Information'},
    ];

    return (
      <Box height="100%" overflow={{vertical: 'scroll'}} width="100%">
        <StyledActivityTable>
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
          <TableBody>
            {!loading &&
              activity.length > 0 &&
              activity.map(a => {
                const ticket = a.externalId
                  ? {
                      type: 'link',
                      to: ticketUrl(a),
                      text: a.externalId,
                    }
                  : 'N/A';
                return (
                  <ActivityRow
                    key={a.correlationId}
                    ticket={ticket}
                    action={a.action}
                    status={a.status}
                    updatedAt={a.updatedAt}
                    createdAt={a.createdAt}
                    optIn={a.optIn}
                    dueDate={a.dueDate}
                    errorReason={a.error}
                  />
                );
              })}
          </TableBody>
        </StyledActivityTable>
        {(loading || !activity.length) && (
          <Box fill pad={{top: 'xlarge'}} align="center">
            {loading ? (
              <FormattedText
                color="dark-2"
                id="activity.table.empty"
                defaultMessage="Searching…"
              />
            ) : (
              <FormattedText
                color="dark-2"
                id="activity.table.empty"
                defaultMessage="No records found"
              />
            )}
          </Box>
        )}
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
  loading: PropTypes.bool.isRequired,
};
