import React from 'react';
import styled from 'styled-components';
import {lighten} from 'polished';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import {Close} from 'grommet-icons';

const Placeholder = styled(Text)`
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

const Input = styled.input`
  flex: 1;
  font-size: 16px;
  color: ${p => (p.disabled ? '#bebebe' : '#212121')};
  height: 19px;
  font-weight: 400;
  padding-top: 29px;
  padding-bottom: 16px;
  padding-top: ${p => (p.value && p.hasPlaceholder ? '28px' : '20px')};
  padding-bottom: ${p => (p.value && p.hasPlaceholder ? '12px' : '20px')};
  padding-left: 22px;
  padding-right: 24px;
  border: 2px solid
    ${p =>
      p.error
        ? `${p.theme.global.colors.alert} !important`
        : p.theme.global.colors['light-5']};
  border-color: ${p =>
    p.disabled
      ? p.theme.global.colors['light-3']
      : p.theme.global.colors['light-5']};
  border-radius: 10px;
  outline: none;

  &:focus,
  &:hover {
    border-color: ${p => !p.disabled && p.theme.global.colors.primary};
  }
`;

const Remove = props => (
  <Box
    width="32px"
    height="32px"
    round="50%"
    border={{color: 'dark-4', size: '2px'}}
    justify="center"
    align="center"
    style={{position: 'absolute', top: 15, right: 20, cursor: 'pointer'}}
    {...props}
  >
    <Close color="dark-4" size="16px" />
  </Box>
);

const FormField = ({
  placeholder,
  value,
  name,
  onChange,
  type,
  error,
  onRemove,
  disabled,
  autoComplete,
  testId,
  readOnly,
  inputProps,
  placeholderProps,
  ...props
}) => (
  <>
    <Box style={{position: 'relative'}} {...props}>
      {placeholder && (
        <Placeholder disabled={disabled} value={value} {...placeholderProps}>
          {placeholder}
        </Placeholder>
      )}
      <Input
        hasPlaceholder={Boolean(placeholder)}
        disabled={disabled || readOnly}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        error={error}
        autoComplete={autoComplete}
        data-test-id={testId}
        readOnly={readOnly}
        {...inputProps}
      />
      {onRemove && <Remove onClick={onRemove} />}
    </Box>

    {error && typeof error === 'string' && (
      <Text color="alert" margin={{left: 'small', top: 'small'}}>
        {error}
      </Text>
    )}
  </>
);

FormField.propTypes = {
  type: PropTypes.string,
  placeholder: PropTypes.node,
  placeholderProps: PropTypes.shape({}),
  value: PropTypes.string.isRequired,
  error: PropTypes.oneOfType([PropTypes.string, PropTypes.bool]),
  onChange: PropTypes.func.isRequired,
  onRemove: PropTypes.func,
  name: PropTypes.string,
  disabled: PropTypes.bool,
  readOnly: PropTypes.bool,
  autoComplete: PropTypes.string,
  testId: PropTypes.string.isRequired,
  inputProps: PropTypes.shape({}),
};

FormField.defaultProps = {
  placeholder: null,
  placeholderProps: {},
  name: '',
  disabled: false,
  readOnly: false,
  error: false,
  type: 'text',
  onRemove: null,
  autoComplete: null,
  inputProps: {},
};

export default FormField;
