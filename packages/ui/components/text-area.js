import React, {useRef, useEffect} from 'react';
import countLines from '@datawallet/common/browser/count-lines';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import {Box, Text, TextArea as GrommetTextArea} from 'grommet';
import {lighten} from 'polished';

const Placeholder = styled.span`
  color: ${p =>
    p.disabled
      ? lighten(0.1, p.theme.global.colors['dark-3'])
      : p.theme.global.colors['dark-3']};
  position: absolute;
  left: 25px;
  font-size: ${p => (p.value ? '13px' : '16px')};
  top: ${p => (p.value ? '13px' : '24px')};
  transition: 0.2s all;
  pointer-events: none;
`;

const StyledTextArea = styled(GrommetTextArea)`
  flex: auto;
  font-size: 16px;
  color: #212121;
  height: 86px;
  padding-top: 49px;
  padding-bottom: 16px;
  padding-top: ${p => (p.value ? '28px' : '20px')};
  padding-bottom: ${p => (p.value ? '12px' : '20px')};
  padding-left: 22px;
  padding-right: 24px;
  border: 2px solid
    ${p => (p.error ? `${p.theme.global.colors.alert} !important` : '#DADADA')};
  border-radius: 10px;
  outline: none;
  box-shadow: none;
  font-weight: 400;

  &:focus {
    border-color: ${p => p.theme.global.colors.primary};
  }
`;

const TextArea = ({
  placeholder,
  value,
  name,
  onChange,
  error,
  disabled,
  testId,
  minLines,
}) => {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current) {
      // base height + (fontsize * nlines)
      ref.current.style.height = `${62 +
        16 * Math.max(minLines, countLines(ref.current))}px`;
    }
  }, [minLines, value]);
  return (
    <>
      <Box style={{position: 'relative'}}>
        {placeholder && (
          <Placeholder value={Boolean(value)}>{placeholder}</Placeholder>
        )}
        <StyledTextArea
          disabled={disabled}
          name={name}
          value={value}
          onChange={onChange}
          ref={ref}
          resize={false}
          data-test-id={testId}
          error={Boolean(error)}
        />
        {error && typeof error === 'string' && (
          <Text color="alert" margin={{left: 'small', top: 'small'}}>
            {error}
          </Text>
        )}
      </Box>
    </>
  );
};

TextArea.propTypes = {
  placeholder: PropTypes.string,
  value: PropTypes.string.isRequired,
  error: PropTypes.oneOfType([PropTypes.string, PropTypes.bool]),
  name: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
  testId: PropTypes.string.isRequired,
  minLines: PropTypes.number,
};

TextArea.defaultProps = {
  placeholder: null,
  error: false,
  disabled: false,
  minLines: 1,
};

export default TextArea;
