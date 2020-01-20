import React from 'react';
import {Box, ResponsiveContext} from 'grommet';
import styled from 'styled-components';
import {node} from 'prop-types';

const OuterBox = styled(Box)`
  height: 100vh;
`;

const ContentBox = styled(Box)`
  max-width: 100%;
  height: 100%;
  width: 100%;
  @media only screen and (max-width: 576px) {
    max-width: 100%;
  }
`;

export default function Content({children}) {
  return (
    <ResponsiveContext.Consumer>
      {size => (
        <OuterBox
          flex={{grow: 3, shrink: 1}}
          align="center"
          pad={{
            top: 'xlarge',
            right: size === 'small' ? 0 : '108px',
            bottom: 'large',
          }}
          overflow="scroll"
        >
          <ContentBox flex={{shrink: 0}}>{children}</ContentBox>
        </OuterBox>
      )}
    </ResponsiveContext.Consumer>
  );
}

Content.propTypes = {
  children: node.isRequired,
};
