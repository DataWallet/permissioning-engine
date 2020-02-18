import React from 'react';
import {Box, Text} from 'grommet';
import {Checkmark} from 'grommet-icons';
import {bool, string, func, number} from 'prop-types';
import FormattedText from '../../formatted-text';

export default function ChecklistItem({
  checked,
  textId,
  textDefault,
  onClick,
  trialDaysEarned,
  trialEnds,
}) {
  return (
    <Box
      pad="small"
      direction="row"
      align="center"
      justify="between"
      gap="small"
      onClick={checked ? null : onClick}
    >
      <Box direction="row" gap="small" align="center">
        {checked && <Checkmark size="small" color="green" />}
        <FormattedText
          id={textId}
          defaultMessage={textDefault}
          color={checked ? 'dark-3' : 'dark-1'}
          style={checked ? {textDecoration: 'line-through'} : {}}
        />
      </Box>

      {trialEnds && (
        <Box direction="row" align="end">
          <Text
            color={checked ? 'dark-3' : 'dark-1'}
            style={checked ? {textDecoration: 'line-through'} : {}}
          >
            {trialDaysEarned} Free {trialDaysEarned > 1 ? 'Days' : 'Day'}
          </Text>
        </Box>
      )}
    </Box>
  );
}

ChecklistItem.propTypes = {
  checked: bool.isRequired,
  textId: string.isRequired,
  textDefault: string.isRequired,
  onClick: func.isRequired,
  trialEnds: string.isRequired,
  trialDaysEarned: number.isRequired,
};
