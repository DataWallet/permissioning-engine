import React from 'react';
import {string, bool, func, arrayOf} from 'prop-types';
import {Box} from 'grommet';
import {STATUSES} from '@datawallet/constants/cosmos';
import FormattedText from '../../../formatted-text';
import {PopoverMenu} from '../../../popover-menu';
import Button from '../../../button';
import CheckBox from '../../../check-box';
import {statusToColor} from '../utils';

const statusItem = {
  ok: checked => (
    <Box direction="row" gap="small" align="center">
      <CheckBox
        size="32px"
        checked={checked}
        color={statusToColor(STATUSES.DOWNLOAD_READY)}
      />
      <FormattedText id="activity.filters.type-option.ok" defaultMessage="Ok" />
    </Box>
  ),
  declined: checked => (
    <Box direction="row" gap="small" align="center">
      <CheckBox
        size="32px"
        checked={checked}
        color={statusToColor(STATUSES.ERROR)}
      />
      <FormattedText
        id="activity.filters.type-option.declined"
        defaultMessage="Declined"
      />
    </Box>
  ),
  pending: checked => (
    <Box direction="row" gap="small" align="center">
      <CheckBox
        size="32px"
        checked={checked}
        color={statusToColor(STATUSES.PENDING)}
      />
      <FormattedText
        id="activity.filters.type-option.pending"
        defaultMessage="Pending"
      />
    </Box>
  ),
};

export default function Statuses({
  statuses,
  menuOpened,
  onMenuOpen,
  onItemClick,
}) {
  return (
    <PopoverMenu
      items={Object.keys(statusItem).map(key => ({
        id: key,
        label: statusItem[key](statuses.includes(key)),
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
        color={statuses.length ? 'dark-2' : 'dark-3'}
        label={
          statuses.length ? (
            <Box direction="row" gap="medium" align="center">
              <FormattedText
                id="activity.filters.statuses"
                defaultMessage="Status"
              />
              <FormattedText
                id="activity.filters.statuses-n"
                defaultMessage="{n}"
                values={{n: statuses.length}}
              />
            </Box>
          ) : (
            <FormattedText
              color="dark-3"
              id="activity.filters.statuses"
              defaultMessage="Status"
            />
          )
        }
      />
    </PopoverMenu>
  );
}

Statuses.defaultProps = {
  statuses: [],
};

Statuses.propTypes = {
  statuses: arrayOf(string),
  menuOpened: bool.isRequired,
  onMenuOpen: func.isRequired,
  onItemClick: func.isRequired,
};
