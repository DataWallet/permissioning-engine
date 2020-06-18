import React from 'react';
import {string, bool, func, arrayOf} from 'prop-types';
import {Box} from 'grommet';
import {ACTIONS, USE_CASE_ACTIONS} from '@datawallet/constants/cosmos';
import FormattedText from '../../../formatted-text';
import {PopoverMenu} from '../../../popover-menu';
import Button from '../../../button';
import CheckBox from '../../../check-box';
import {actionToColor, actionToText} from '../utils';

const typeItems = {
  [USE_CASE_ACTIONS.OPT_OUT]: checked => (
    <Box direction="row" gap="small" align="center">
      <CheckBox
        size="32px"
        checked={checked}
        color={actionToColor(USE_CASE_ACTIONS.OPT_OUT)}
      />
      <FormattedText
        id="activity.filters.type-option.optout"
        defaultMessage={actionToText(USE_CASE_ACTIONS.OPT_OUT)}
      />
    </Box>
  ),
  [USE_CASE_ACTIONS.OPT_IN]: checked => (
    <Box direction="row" gap="small" align="center">
      <CheckBox
        size="32px"
        checked={checked}
        color={actionToColor(USE_CASE_ACTIONS.OPT_IN)}
      />
      <FormattedText
        id="activity.filters.type-option.optin"
        defaultMessage={actionToText(USE_CASE_ACTIONS.OPT_IN)}
      />
    </Box>
  ),
  [ACTIONS.DOWNLOAD]: checked => (
    <Box direction="row" gap="small" align="center">
      <CheckBox
        size="32px"
        checked={checked}
        color={actionToColor(ACTIONS.DOWNLOAD)}
      />
      <FormattedText
        id="activity.filters.type-option.download"
        defaultMessage={actionToText(ACTIONS.DOWNLOAD)}
      />
    </Box>
  ),
  [ACTIONS.LOOKUP]: checked => (
    <Box direction="row" gap="small" align="center">
      <CheckBox
        size="32px"
        checked={checked}
        color={actionToColor(ACTIONS.LOOKUP)}
      />
      <FormattedText
        id="activity.filters.type-option.lookup"
        defaultMessage={actionToText(ACTIONS.LOOKUP)}
      />
    </Box>
  ),
  [ACTIONS.DO_NOT_SELL]: checked => (
    <Box direction="row" gap="small" align="center">
      <CheckBox
        size="32px"
        checked={checked}
        color={actionToColor(ACTIONS.DO_NOT_SELL)}
      />
      <FormattedText
        id="activity.filters.type-option.do-not-sell"
        defaultMessage={actionToText(ACTIONS.DO_NOT_SELL)}
      />
    </Box>
  ),
  [ACTIONS.DELETE]: checked => (
    <Box direction="row" gap="small" align="center">
      <CheckBox
        size="32px"
        checked={checked}
        color={actionToColor(ACTIONS.DELETE)}
      />
      <FormattedText
        id="activity.filters.type-option.delete"
        defaultMessage={actionToText(ACTIONS.DELETE)}
      />
    </Box>
  ),
  [ACTIONS.RECTIFY]: checked => (
    <Box direction="row" gap="small" align="center">
      <CheckBox
        size="32px"
        checked={checked}
        color={actionToColor(ACTIONS.RECTIFY)}
      />
      <FormattedText
        id="activity.filters.type-option.rectify"
        defaultMessage={actionToText(ACTIONS.RECTIFY)}
      />
    </Box>
  ),
};

export default function Types({types, menuOpened, onMenuOpen, onItemClick}) {
  return (
    <PopoverMenu
      items={Object.keys(typeItems).map(key => ({
        id: key,
        label: typeItems[key](types.includes(key)),
        onClick: () => onItemClick(key),
      }))}
      menuOpen={menuOpened}
      closeMenu={() => onMenuOpen(false)}
      position="bottom"
      align="start"
    >
      <Button
        outline
        round="large"
        height="2.5rem"
        onClick={() => onMenuOpen(true)}
        color={types.length ? 'dark-2' : 'dark-3'}
        label={
          types.length ? (
            <Box direction="row" gap="medium" align="center">
              <FormattedText
                id="activity.filters.types"
                defaultMessage="Type"
              />
              <FormattedText
                id="activity.filters.types-n"
                defaultMessage="{n}"
                values={{n: types.length}}
              />
            </Box>
          ) : (
            <FormattedText
              id="activity.filters.types"
              defaultMessage="Type"
              color="dark-3"
            />
          )
        }
      />
    </PopoverMenu>
  );
}

Types.defaultProps = {
  types: [],
};

Types.propTypes = {
  types: arrayOf(string),
  menuOpened: bool.isRequired,
  onMenuOpen: func.isRequired,
  onItemClick: func.isRequired,
};
