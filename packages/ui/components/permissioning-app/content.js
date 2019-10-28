import React from 'react';
import {Box} from 'grommet';
import styled from 'styled-components';
import {node} from 'prop-types';

const OuterBox = styled(Box)`
  height: 100vh;
`;

const ContentBox = styled(Box)`
  width: 608px;
  @media only screen and (max-width: 576px) {
    width: 100vw;
  }
`;

export default function Content({children}) {
  return (
    <OuterBox
      flex={{grow: 3}}
      align="center"
      pad={{top: 'xlarge'}}
      overflow="scroll"
    >
      <ContentBox flex={{shrink: 0}}>{children}</ContentBox>
    </OuterBox>
  );
}

Content.propTypes = {
  children: node.isRequired,
};
