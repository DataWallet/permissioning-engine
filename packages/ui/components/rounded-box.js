import React from 'react';
import {func, bool, shape, string, node} from 'prop-types';
import {Close} from 'grommet-icons';
import {Box} from 'grommet';
import styled from 'styled-components';
import Button from './button';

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

const CloseBtnContainer = styled(Box)`
  position: absolute;
  top: 0px;
  right: 10px;
`;

const RoundedBox = ({
  forwardedRef,
  headerRender,
  render,
  contentBackgroundColor,
  contentBoxStyle,
  containerBorder,
  containerBoxStyle,
  withShadow,
  headerPadding,
  modal,
  onDismiss,
  className,
}) => {
  return (
    <Box
      style={{
        position: 'relative',
      }}
      margin={{horizontal: 'auto', bottom: 'large'}}
      align="center"
      flex={{shrink: 0}}
      ref={forwardedRef}
      className={className}
      {...containerBoxStyle}
    >
      {withShadow && <Shadow />}
      <Box background="white" round="22px" {...containerBorder}>
        {modal && (
          <CloseBtnContainer>
            <Button onClick={onDismiss} icon={<Close size="small" />} plain />
          </CloseBtnContainer>
        )}

        {headerRender && (
          <Box
            pad={headerPadding || {vertical: 'large'}}
            flex={{shrink: 0}}
            style={{
              position: 'relative',
            }}
          >
            {headerRender()}
          </Box>
        )}
        <Box
          background={contentBackgroundColor}
          round={{size: '22px', corner: headerRender ? 'bottom' : undefined}}
          style={{
            position: 'relative',
          }}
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
  containerBoxStyle: null,
  modal: false,
  onDismiss: null,
  forwardedRef: null,
  className: '',
};

RoundedBox.propTypes = {
  render: func.isRequired,
  contentBackgroundColor: string,
  containerBorder: shape({border: shape({color: string, style: string})}),
  contentBoxStyle: shape(Box.propTypes),
  containerBoxStyle: shape(Box.propTypes),
  headerRender: func,
  withShadow: bool,
  headerPadding: shape({pad: string}),
  modal: bool,
  onDismiss: func,
  forwardedRef: node,
  className: string,
};

export default React.forwardRef((props, ref) => (
  <RoundedBox forwardedRef={ref} {...props} />
));
