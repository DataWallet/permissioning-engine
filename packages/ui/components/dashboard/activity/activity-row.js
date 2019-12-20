import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import {TableRow, TableCell, Text} from 'grommet';

function ActivityRow({columns, className}) {
  return (
    <TableRow className={className}>
      {columns.map(column => {
        if (column && column.type === 'link') {
          return (
            <TableCell>
              <a href={column.to}>
                <Text color="primary">{column.value}</Text>
              </a>
            </TableCell>
          );
        }

        return (
          <TableCell>
            <Text style={{whiteSpace: 'nowrap'}}>{column}</Text>
          </TableCell>
        );
      })}
    </TableRow>
  );
}

ActivityRow.defaultProps = {
  className: null,
};
ActivityRow.propTypes = {
  columns: PropTypes.arrayOf(
    PropTypes.oneOf(PropTypes.string, PropTypes.object),
  ).isRequired,
  className: PropTypes.string,
};

export default styled(ActivityRow)``;
