import React, {useRef, useEffect, useState, forwardRef} from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import {Box, Text, Stack, Button} from 'grommet';
import {Clone} from 'grommet-icons';
import copyToClipboard from 'copy-to-clipboard';

const Wrapper = styled(Box)`
  flex: 1;
  font-size: 16px;
  height: 19px;
  font-weight: 400;
  padding-top: 29px;
  padding-bottom: 16px;
  padding-top: 20px;
  padding-bottom: 20px;
  padding-left: 22px;
  padding-right: 48px;
  outline: none;
  border-radius: 4px;

  > span {
    font-family: 'GT-America-Mono', monospace;
    text-overflow: ellipsis;
    overflow-x: hidden;
    min-height: 18px;
  }
  button {
    position: absolute;
    right: 14px;
    top: 16px;
    svg {
      transition: opacity ease 0.2s;
      opacity: 0.5;
    }
    &:hover svg {
      opacity: 1;
    }
  }
`;

const transitionSpeed = 300;
const Tooltip = styled(Box).attrs(({visible, hidden}) => ({
  style: {
    opacity: visible ? 1 : 0,
    transform: visible
      ? `translate3d(13px, -30px, 0)`
      : `translate3d(13px, ${hidden ? '-60px' : 0}, 0)`,
  },
}))`
  transition: all ease ${transitionSpeed / 1000}s;
`;

const WithRefCloneIcon = forwardRef((props, ref) => (
  <div ref={ref}>
    <Clone {...props} />
  </div>
));

function selectElementContents(el) {
  const range = document.createRange();
  range.selectNodeContents(el);
  const section = window.getSelection();
  section.removeAllRanges();
  section.addRange(range);
}

export const PlainClipboard = forwardRef(
  ({value, textProps, iconProps}, ref) => {
    const [showTooltip, setShowTooltip] = useState(-1);

    useEffect(() => {
      if (showTooltip === 0) {
        const timeout = setTimeout(() => setShowTooltip(1), 1000);
        return () => clearTimeout(timeout);
      }
      if (showTooltip === 1) {
        const timeout = setTimeout(() => setShowTooltip(-1), transitionSpeed);
        return () => clearTimeout(timeout);
      }
      return undefined;
    }, [showTooltip]);

    return (
      <Box align="center" direction="row">
        <Text {...textProps}>
          <span ref={ref}>{value}</span>
        </Text>
        <Button
          // ref={buttonRef}
          plain
          onClick={e => {
            e.stopPropagation();
            setShowTooltip(0);
            copyToClipboard(value);
          }}
          label={
            <Stack anchor="top-right">
              <WithRefCloneIcon color="dark-1" {...iconProps} />

              <Tooltip
                visible={showTooltip === 0}
                hidden={showTooltip === 1}
                pad={{horizontal: 'small'}}
                round="xxsmall"
                background="dark-1"
              >
                <Text color="white">Copied!</Text>
              </Tooltip>
            </Stack>
          }
        />
      </Box>
    );
  },
);

PlainClipboard.propTypes = {
  value: PropTypes.string.isRequired,
  iconProps: PropTypes.shape({
    size: PropTypes.string,
    color: PropTypes.string,
  }).isRequired,
  textProps: Text.propTypes.isRequired,
};

const ClipboardField = ({value, ...props}) => {
  const ref = useRef(null);
  return (
    <Box
      style={{position: 'relative'}}
      {...props}
      onClick={() => selectElementContents(ref.current)}
    >
      <Wrapper background="#F8F8F8" border={{color: '#EFEFF4'}}>
        <PlainClipboard
          value={value}
          textProps={{color: 'dark-1'}}
          iconProps={{size: 'medium'}}
          ref={ref}
        />
      </Wrapper>
    </Box>
  );
};

ClipboardField.propTypes = {
  value: PropTypes.string.isRequired,
  ...Box.propTypes,
};

export default ClipboardField;
