import React from 'react';
import {Box} from 'grommet';
import Menu from './menu';
import Content from './content';

export default function Layout({companyName, email, children}) {
  return (
    <Box fill direction="row">
      <Menu email={email} companyName={companyName} />
      {children}
    </Box>
  );
}

Layout.propTypes = {
  ...Menu.propTypes,
  ...Content.propTypes,
};
