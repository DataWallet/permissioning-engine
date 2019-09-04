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

const RoundedBox = (
  {
    headerRender,
    render,
    contentBackgroundColor,
    contentBoxStyle,
    containerBorder,
    withShadow,
    headerPadding,
  },
  ref,
) => {
  return (
    <Box
      style={{
        position: 'relative',
        maxWidth: 576 /* TODO: remove this shite */,
      }}
      margin={{bottom: 'large'}}
      align="center"
      flex={{shrink: 0}}
      ref={ref}
    >
      {withShadow && <Shadow />}
      <Box
        background="white"
        round="22px"
        overflow="visible"
        {...containerBorder}
      >
        {headerRender && (
          <Box pad={headerPadding || {vertical: 'large'}}>{headerRender()}</Box>
        )}
        <Box
          background={contentBackgroundColor}
          round={{size: '22px', corner: headerRender ? 'bottom' : undefined}}
          {...contentBoxStyle}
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
  contentBackgroundColor: 'light-1',
  containerBorder: null,
  contentBoxStyle: null,
};

RoundedBox.propTypes = {
  render: func.isRequired,
  contentBackgroundColor: string,
  containerBorder: shape({border: shape({color: string, style: string})}),
  contentBoxStyle: Box.propTypes,
  headerRender: func,
  withShadow: bool,
  headerPadding: shape({pad: string}),
};

export default React.forwardRef(RoundedBox);
