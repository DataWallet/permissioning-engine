import React from 'react';
import {Box} from 'grommet';
import styled from 'styled-components';
import {node, string} from 'prop-types';
import Back from '../back';

const OuterBox = styled(Box)`
  height: 100%;
`;

const ContentBox = styled(Box)`
  max-width: 100%;
  height: 100%;
  width: 100%;
  @media only screen and (max-width: 576px) {
    max-width: 100%;
  }
`;

export default function Content({children, backURL}) {
  if (backURL) {
    return (
      <Box>
        <Back url={backURL} />
        <ContentBox
          flex={{shrink: 0}}
          alignSelf="center"
          style={{
            maxWidth: '1014px',
          }}
          pad={{top: '160px'}}
        >
          {children}
        </ContentBox>
      </Box>
    );
  }
  return (
    <OuterBox
      flex={{grow: 3, shrink: 1}}
      align="center"
      pad={{
        bottom: 'large',
      }}
    >
      <ContentBox flex={{shrink: 0}}>{children}</ContentBox>
    </OuterBox>
  );
}

Content.defaultProps = {
  backURL: null,
};

Content.propTypes = {
  children: node.isRequired,
  backURL: string,
};
