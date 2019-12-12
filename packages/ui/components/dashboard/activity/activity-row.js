import React from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import {TableRow, TableCell, Text} from 'grommet';

function ActivityRow({columns, className}) {
  return (
    <TableRow className={className}>
      <TableCell>
        <Text style={{whiteSpace: 'nowrap'}}>{columns[0]}</Text>
      </TableCell>
      <TableCell>
        <Text style={{whiteSpace: 'nowrap'}}>{columns[1]}</Text>
      </TableCell>
      <TableCell>
        <Text style={{whiteSpace: 'nowrap'}}>{columns[2]}</Text>
      </TableCell>
      <TableCell>
        <Text style={{whiteSpace: 'nowrap'}}>{columns[3]}</Text>
      </TableCell>
      <TableCell>
        <Text style={{whiteSpace: 'nowrap'}}>{columns[4]}</Text>
      </TableCell>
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
