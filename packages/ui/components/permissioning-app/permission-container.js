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

const PermissionContainer = ({headerRender, render}) => {
  return (
    <Box
      style={{position: 'relative'}}
      margin={{bottom: 'large'}}
      align="center"
      flex={{shrink: 0}}
    >
      <Shadow />
      <Box background="white" round="22px" pad={{top: 'large'}}>
        {headerRender && (
          <Box
            pad={{bottom: 'xlarge', top: 'medium'}}
            border={{side: 'bottom', color: 'light-1'}}
          >
            {headerRender()}
          </Box>
        )}
        <Box background="light-3" round={{size: '22px', corner: 'bottom'}}>
          {render()}
        </Box>
      </Box>
    </Box>
  );
};

PermissionContainer.propTypes = {
  render: func.isRequired,
  headerRender: func.isRequired,
};

export default PermissionContainer;
