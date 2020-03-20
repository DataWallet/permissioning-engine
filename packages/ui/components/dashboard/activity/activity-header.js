import React from 'react';
import PropTypes from 'prop-types';
import {TableCell} from 'grommet';
import FormattedText from '../../formatted-text';

function ActivityHeader({name, displayName}) {
  return (
    <TableCell pad="medium" scope="col">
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
