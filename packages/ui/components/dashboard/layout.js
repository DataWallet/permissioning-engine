import React from 'react';
import {Box} from 'grommet';
import Menu from './menu';
import Content from './content';

export default function Layout({
  companyName,
  email,
  children,
  menuItems,
  profileItems,
  onDisabledItemClick,
}) {
  return (
    <Box fill direction="row">
      <Menu
        email={email}
        companyName={companyName}
        items={menuItems}
        profileItems={profileItems}
        onDisabledItemClick={onDisabledItemClick}
      />
      {children}
    </Box>
  );
}

Layout.propTypes = {
  ...Menu.propTypes,
  ...Content.propTypes,
};
