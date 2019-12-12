import React from 'react';
import PropTypes from 'prop-types';
import {Box, TableCell} from 'grommet';
import {CaretDown, CaretUp} from 'grommet-icons';
import Button from '../../button';

function SortIcon({direction}) {
  return (
    <Box align="center" justify="center">
      <CaretUp
        size="8px"
        color={direction && direction === 'asc' ? 'primary' : 'dark-2'}
      />
      <CaretDown
        size="8px"
        color={direction && direction === 'desc' ? 'primary' : 'dark-2'}
      />
    </Box>
  );
}

SortIcon.propTypes = {
  direction: PropTypes.string.isRequired,
};

function ActivityHeader({name, sort, desc, displayName, onClick}) {
  let Icon;
  if (onClick) {
    const direction = desc ? 'desc' : 'asc';
    Icon = <SortIcon direction={sort === name ? direction : null} />;
  }

  return (
    <TableCell>
      <Button
        plain
        onClick={onClick && onClick(name)}
        label={displayName}
        icon={Icon}
        reverseIcon
        style={{cursor: onClick ? 'pointer' : 'initial'}}
      />
    </TableCell>
  );
}

ActivityHeader.defaultProps = {
  sort: null,
  desc: null,
  onClick: null,
};

ActivityHeader.propTypes = {
  name: PropTypes.string.isRequired,
  displayName: PropTypes.string.isRequired,
  sort: PropTypes.string,
  desc: PropTypes.bool,
  onClick: PropTypes.func,
};

export default ActivityHeader;
