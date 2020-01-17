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
import {actionToColor, statusToColor} from './utils';

function ActivityRow({
  userId,
  action,
  // requestId,
  status,
  updatedAt,
  createdAt,
  optIn,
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
  const daysSpent = differenceInDays(new Date(), new Date(createdAt));
  const daysLeft = 45 - daysSpent;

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
          <Badge label={action} color={actionToColor(actionColor)} />
        </Box>
      </TableCell>
      <TableCell pad={{vertical: 'small', horizontal: 'medium'}}>
        <Text style={{whiteSpace: 'nowrap'}} a11yTitle={userId}>
          {truncate(userId, {length: 16})}
        </Text>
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
            color={daysLeft < 5 ? 'alert' : undefined}
          >
            {dueText}
          </Text>
        )}
      </TableCell>
    </TableRow>
  );
}

ActivityRow.defaultProps = {
  className: null,
  userId: '',
  action: '',
  // requestId: '',
  status: '',
  updatedAt: '',
  createdAt: '',
  optIn: null,
};
ActivityRow.propTypes = {
  userId: PropTypes.string,
  action: PropTypes.string,
  // requestId: PropTypes.string,
  status: PropTypes.string,
  updatedAt: PropTypes.string,
  createdAt: PropTypes.string,
  optIn: PropTypes.string,
  className: PropTypes.string,
};

export default styled(ActivityRow)``;
