import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import {TableRow, TableCell, Text} from 'grommet';

function ActivityRow({columns, className, children}) {
  console.log(columns);
  return (
    <TableRow className={className}>
      {children.map(column =>
        typeof column === 'string' || column === null ? (
          <TableCell>
            <Text style={{whiteSpace: 'nowrap'}}>{column}</Text>
          </TableCell>
        ) : (
          <TableCell>{column}</TableCell>
        ),
      )}
    </TableRow>
  );
}

ActivityRow.defaultProps = {
  className: null,
};
ActivityRow.propTypes = {
  columns: PropTypes.arrayOf(PropTypes.string).isRequired,
  className: PropTypes.string,
};

export default styled(ActivityRow)``;
