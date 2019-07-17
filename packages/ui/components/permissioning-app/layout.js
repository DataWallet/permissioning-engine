import React from 'react';
import {Box} from 'grommet';
import Menu from './menu';
import Content from './content';

export default function Layout() {
  return (
    <Box fill direction="row">
      <Menu />
      <Content />
    </Box>
  );
}
