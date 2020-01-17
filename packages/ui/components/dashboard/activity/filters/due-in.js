import React from 'react';
import {string, bool, func} from 'prop-types';
import FormattedText from '../../../formatted-text';
import {PopoverMenu} from '../../../popover-menu';
import Button from '../../../button';

const dueItems = {
  any: (
    <FormattedText id="activity.filters.due-option.any" defaultMessage="Any" />
  ),
  overdue: (
    <FormattedText
      color="alert"
      id="activity.filters.due-option.overdue"
      defaultMessage="Overdue"
    />
  ),
  today: (
    <FormattedText
      id="activity.filters.due-option.today"
      defaultMessage="Today"
    />
  ),
  '5days': (
    <FormattedText
      id="activity.filters.due-option.5days"
      defaultMessage="< 5 days"
    />
  ),
  '10days': (
    <FormattedText
      id="activity.filters.due-option.10days"
      defaultMessage="< 10 days"
    />
  ),
};

export default function DueIn({dueIn, menuOpened, onMenuOpen, onItemClick}) {
  return (
    <PopoverMenu
      items={Object.keys(dueItems).map(key => ({
        id: key,
        label: dueItems[key],
        onClick: () => onItemClick(key),
      }))}
      menuOpen={menuOpened}
      closeMenu={() => onMenuOpen(false)}
      position="bottom"
      align="start"
      visibleItems={3.5}
    >
      <Button
        outline
        round="large"
        height="2.5rem"
        onClick={() => onMenuOpen(true)}
        color={dueIn ? 'dark-2' : 'dark-3'}
        label={
          dueIn ? (
            dueItems[dueIn]
          ) : (
            <FormattedText
              color="dark-3"
              id="activity.filters.due-btn"
              defaultMessage="Due in"
            />
          )
        }
      />
    </PopoverMenu>
  );
}

DueIn.defaultProps = {
  dueIn: null,
};

DueIn.propTypes = {
  dueIn: string,
  menuOpened: bool.isRequired,
  onMenuOpen: func.isRequired,
  onItemClick: func.isRequired,
};
