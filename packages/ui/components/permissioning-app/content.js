import React from 'react';
import {Box} from 'grommet';
import styled from 'styled-components';
import {node} from 'prop-types';

const OuterBox = styled(Box)`
  min-height: 100vh;
`;

const ContentBox = styled(Box)`
  position: relative;
  max-width: 608px;
`;

export default function Content({children}) {
  return (
    <OuterBox flex={{grow: 3}} align="center" pad={{top: 'xlarge'}}>
      <ContentBox>{children}</ContentBox>
    </OuterBox>
  );
}

Content.propTypes = {
  children: node.isRequired,
};
