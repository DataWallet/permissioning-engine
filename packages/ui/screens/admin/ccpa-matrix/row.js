import React from 'react';
import {TableRow, TableCell, Box, Text} from 'grommet';
import PropTypes from 'prop-types';

function UnpaddedCell({children}) {
  return (
    <TableCell
      plain
      scope="row"
      verticalAlign="top"
      style={{paddingLeft: '12px'}}
    >
      {children}
    </TableCell>
  );
}

export default function Row({ccpaPiTag, sources, buyers, shares, useCases}) {
  return (
    <TableRow style={{borderTop: `1px solid`}}>
      <UnpaddedCell>
        <strong>{ccpaPiTag}</strong>
      </UnpaddedCell>
      {[sources, useCases, buyers, shares].map(data => {
        if (!data || data.length === 0) {
          return <TableCell scope="row" />;
        }

        return (
          <UnpaddedCell>
            <Box style={{whiteSpace: 'nowrap'}}>
              {data.map(item => (
                <Text>- {item}</Text>
              ))}
            </Box>
          </UnpaddedCell>
        );
      })}
    </TableRow>
  );
}

UnpaddedCell.propTypes = {
  children: PropTypes.node.isRequired,
};

Row.propTypes = {
  ccpaPiTag: PropTypes.string.isRequired,
  sources: PropTypes.arrayOf(PropTypes.any).isRequired,
  buyers: PropTypes.arrayOf(PropTypes.any).isRequired,
  shares: PropTypes.arrayOf(PropTypes.any).isRequired,
  useCases: PropTypes.arrayOf(PropTypes.any).isRequired,
};
