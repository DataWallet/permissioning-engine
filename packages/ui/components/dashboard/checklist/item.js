import React from 'react';
import {Box} from 'grommet';
import {Checkmark} from 'grommet-icons';
import {bool, string, func} from 'prop-types';
import FormattedText from '../../formatted-text';

export default function ChecklistItem({checked, textId, textDefault, onClick}) {
  if (checked) {
    return (
      <Box pad="small" gap="small" direction="row" align="center">
        <Checkmark size="small" color="green" />
        <FormattedText
          id={textId}
          defaultMessage={textDefault}
          color="dark-3"
          style={{textDecoration: 'line-through'}}
        />
      </Box>
    );
  }

  return (
    <Box pad="small" onClick={onClick}>
      <FormattedText id={textId} defaultMessage={textDefault} color="dark-1" />
    </Box>
  );
}

ChecklistItem.propTypes = {
  checked: bool.isRequired,
  textId: string.isRequired,
  textDefault: string.isRequired,
  onClick: func.isRequired,
};
