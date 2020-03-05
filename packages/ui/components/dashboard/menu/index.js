import React, {useState} from 'react';
import {string, func, bool, arrayOf, shape, number, any} from 'prop-types';
import {Box, ResponsiveContext, Layer} from 'grommet';

import MenuButton from './button';
import MenuItems from './items';

export default function Menu({
  email,
  companyName,
  company,
  checklistItems,
  companyApiSettings,
  items,
  onDisabledItemClick,
  startTour,
  showTour,
  tourEnded,
  tourOpen,
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <ResponsiveContext.Consumer>
      {size =>
        size === 'small' ? (
          <Box
            style={{
              position: isOpen ? 'absolute' : 'initial',
            }}
          >
            <MenuButton onClick={() => setIsOpen(true)} isOpen={isOpen} />

            {isOpen && (
              <Layer
                onEsc={() => setIsOpen(false)}
                onClickOutside={() => setIsOpen(false)}
              >
                <MenuItems
                  size={size}
                  onCloseMenu={() => setIsOpen(false)}
                  email={email}
                  companyName={companyName}
                  items={items}
                  onDisabledItemClick={onDisabledItemClick}
                  company={company}
                  checklistItems={checklistItems}
                  companyApiSettings={companyApiSettings}
                />
              </Layer>
            )}
          </Box>
        ) : (
          <MenuItems
            startTour={startTour}
            showTour={showTour}
            tourEnded={tourEnded}
            tourOpen={tourOpen}
            size={size}
            email={email}
            companyName={companyName}
            items={items}
            onDisabledItemClick={onDisabledItemClick}
            company={company}
            checklistItems={checklistItems}
            companyApiSettings={companyApiSettings}
          />
        )
      }
    </ResponsiveContext.Consumer>
  );
}
Menu.defaultProps = {
  company: {
    settings: {},
  },
  companyApiSettings: {},
  email: '',
  companyName: '',
  items: MenuItems.defaultProps.items,
  onDisabledItemClick: MenuItems.defaultProps.onDisabledItemClick,
  tourEnded: false,
  tourOpen: false,
};

Menu.propTypes = {
  email: string,
  companyName: string,
  items: MenuItems.propTypes.items,
  onDisabledItemClick: MenuItems.propTypes.onDisabledItemClick,
  startTour: func.isRequired,
  showTour: bool.isRequired,
  tourEnded: bool,
  tourOpen: bool,
  company: any, // eslint-disable-line
  companyApiSettings: any, // eslint-disable-line
  checklistItems: arrayOf(
    shape({
      textId: string,
      textDefault: string,
      onClick: func,
      checked: func,
      trialDaysEarned: number,
    }),
  ).isRequired,
};
