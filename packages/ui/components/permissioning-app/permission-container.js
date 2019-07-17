import React from 'react';
import {func} from 'prop-types';
import {Box} from 'grommet';
import styled from 'styled-components';

const Shadow = styled.div`
  position: absolute;
  transform: translateY(25%);
  width: 80%;
  height: 80%;
  border-radius: 24px;
  background: rgba(0, 0, 0, 0.28);
  filter: blur(21px);
  & + div {
    z-index: 1;
  }
`;

const PermissionContainer = ({render}) => {
  return (
    <Box
      style={{position: 'relative'}}
      margin={{bottom: 'large'}}
      align="center"
      flex={{shrink: 0}}
    >
      <Shadow />
      <Box background="white" round="medium" pad={{vertical: 'medium'}}>
        {render()}
      </Box>
    </Box>
  );
};

PermissionContainer.propTypes = {
  render: func.isRequired,
};

export default PermissionContainer;
