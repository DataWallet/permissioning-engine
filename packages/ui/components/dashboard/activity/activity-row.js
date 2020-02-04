import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import truncate from 'lodash/truncate';
import {TableRow, TableCell, Text, Box} from 'grommet';
import {
  USE_CASE_STATUSES,
  USE_CASE_ACTIONS,
} from '@datawallet/constants/cosmos';
import differenceInDays from 'date-fns/differenceInDays';
import Badge from '../../badge';
import {
  actionToColor,
  statusToColor,
  actionToText,
  canBeOverdue,
} from './utils';
import ExternalLink from '../../external-link';

function ActivityRow({
  ticket,
  action,
  status,
  updatedAt,
  createdAt,
  optIn,
  dueDate,
  className,
}) {
  const isPermissionChange = optIn != null;
  let statusText;
  let actionColor = action;
  if (isPermissionChange) {
    statusText = optIn ? USE_CASE_STATUSES.OPT_IN : USE_CASE_STATUSES.OPT_OUT;
    // eslint-disable-next-line no-param-reassign
    actionColor = optIn ? USE_CASE_ACTIONS.OPT_IN : USE_CASE_ACTIONS.OPT_OUT;
  } else {
    statusText = status.replace(/[-_]/g, ' ');
  }
  const daysLeft = differenceInDays(new Date(dueDate), new Date());

  let dueText;
  if (daysLeft > 1) {
    dueText = `${daysLeft} Days`;
  } else if (daysLeft === 1) {
    dueText = `${daysLeft} Days`;
  } else if (daysLeft === 0) {
    dueText = `Last day`;
  } else if (daysLeft < 0) {
    dueText = `${Math.abs(daysLeft)} Days overdue`;
  }

  return (
    <TableRow className={className}>
      <TableCell pad={{vertical: 'small', horizontal: 'medium'}}>
        <Box>
          <Badge
            label={actionToText(actionColor)}
            color={actionToColor(actionColor)}
          />
        </Box>
      </TableCell>
      <TableCell pad={{vertical: 'small', horizontal: 'medium'}}>
        {ticket && ticket.type === 'link' ? (
          <ExternalLink href={ticket.to}>
            <Text
              style={{whiteSpace: 'nowrap'}}
              a11yTitle={ticket.text}
              color="primary"
            >
              {truncate(ticket.text, {length: 16})}
            </Text>
          </ExternalLink>
        ) : (
          <Text style={{whiteSpace: 'nowrap'}} a11yTitle={ticket}>
            {truncate(ticket, {length: 16})}
          </Text>
        )}
      </TableCell>
      <TableCell pad={{vertical: 'small', horizontal: 'medium'}}>
        <Text
          style={{whiteSpace: 'nowrap'}}
          color={statusToColor(status || statusText)}
        >
          {statusText
            .charAt(0)
            .toUpperCase()
            .concat(statusText.substr(1))}
        </Text>
      </TableCell>
      <TableCell pad={{vertical: 'small', horizontal: 'medium'}}>
        <Text style={{whiteSpace: 'nowrap'}}>
          {new Date(updatedAt || createdAt).toLocaleString()}
        </Text>
      </TableCell>
      <TableCell pad={{vertical: 'small', horizontal: 'medium'}}>
        {isPermissionChange ? (
          <Text>-</Text>
        ) : (
          <Text
            style={{whiteSpace: 'nowrap'}}
            color={
              canBeOverdue(status || statusText) && daysLeft < 5
                ? 'alert'
                : undefined
            }
          >
            {canBeOverdue(status || statusText) ? dueText : '-'}
          </Text>
        )}
      </TableCell>
    </TableRow>
  );
}

ActivityRow.defaultProps = {
  className: null,
  ticket: '',
  action: '',
  status: '',
  updatedAt: '',
  createdAt: '',
  dueDate: '',
  optIn: null,
};
ActivityRow.propTypes = {
  ticket: PropTypes.string,
  action: PropTypes.string,
  status: PropTypes.string,
  updatedAt: PropTypes.string,
  createdAt: PropTypes.string,
  dueDate: PropTypes.string,
  optIn: PropTypes.string,
  className: PropTypes.string,
};

export default styled(ActivityRow)``;
