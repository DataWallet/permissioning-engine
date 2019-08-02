import React from 'react';
import {func, object} from 'prop-types';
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

const RoundedBox = ({headerRender, render, withShadow = true}) => {
  return (
    <Box
      style={{position: 'relative'}}
      margin={{bottom: 'large'}}
      align="center"
      flex={{shrink: 0}}
    >
      {withShadow && <Shadow />}
      <Box background="white" round="22px">
        {headerRender && (
          <Box
            border={{side: 'bottom', color: 'light-1'}}
            pad={{vertical: 'large'}}
            {...headerBoxProps}
          >
            {headerRender()}
          </Box>
        )}
        <Box
          background="light-3"
          round={{size: '22px', corner: headerRender ? 'bottom' : undefined}}
        >
          {render()}
        </Box>
      </Box>
    </Box>
  );
};

RoundedBox.defaultProps = {
  headerRender: null,
  withShadow: true,
};

RoundedBox.propTypes = {
  render: func.isRequired,
  headerRender: func,
  withShadow: bool,
};

export default RoundedBox;
