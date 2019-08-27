import React from 'react';
import {Box} from 'grommet';
import Menu from './menu';
import Content from './content';

export default function Layout({onCloseApp, pendingRequests, email, children}) {
  return (
    <Box fill direction="row">
      <Menu
        onCloseApp={onCloseApp}
        pendingRequests={pendingRequests}
        email={email}
      />
      {children}
    </Box>
  );
}
Layout.defaultProps = {
  ...Menu.defaultProps,
  ...Content.defaultProps,
};

Layout.propTypes = {
  ...Menu.propTypes,
  ...Content.propTypes,
};
