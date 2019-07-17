import React from 'react';
import {Box} from 'grommet';
import styled from 'styled-components';
import {node} from 'prop-types';

const ContentBox = styled(Box)`
  max-width: 608px;
`;
export default function Content({children}) {
  return (
    <Box height="100vh" flex={{grow: 3}} align="center" pad={{top: 'xlarge'}}>
      <ContentBox>{children}</ContentBox>
    </Box>
  );
}

Content.propTypes = {
  children: node.isRequired,
};
