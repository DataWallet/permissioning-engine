import React from 'react';
import {func, bool, shape, string} from 'prop-types';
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

const RoundedBox = ({
  headerRender,
  render,
  withShadow = true,
  headerPadding,
}) => {
  return (
    <Box
      style={{position: 'relative'}}
      margin={{bottom: 'large'}}
      align="center"
      flex={{shrink: 0}}
    >
      {withShadow && <Shadow />}
      <Box background="white" round="22px" overflow="hidden">
        {headerRender && (
          <Box
            border={{side: 'bottom', color: 'light-1'}}
            pad={headerPadding || {vertical: 'large'}}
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
  headerPadding: null,
};

RoundedBox.propTypes = {
  render: func.isRequired,
  headerRender: func,
  withShadow: bool,
  headerPadding: shape({pad: string}),
};

export default RoundedBox;
