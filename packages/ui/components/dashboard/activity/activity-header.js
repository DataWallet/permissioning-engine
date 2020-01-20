import React from 'react';
import PropTypes from 'prop-types';
import {TableCell} from 'grommet';
import FormattedText from '../../formatted-text';

function ActivityHeader({name, displayName}) {
  return (
    <TableCell
      border={{
        side: 'top',
        color: 'light-3',
      }}
      pad="medium"
    >
      <FormattedText
        id={`activity.table.header.${name}`}
        defaultMessage={displayName}
        color="dark-2"
      />
    </TableCell>
  );
}

ActivityHeader.propTypes = {
  name: PropTypes.string.isRequired,
  displayName: PropTypes.string.isRequired,
};

export default ActivityHeader;
