import React from 'react';
import styled from 'styled-components';
import {Box} from 'grommet';
import PropTypes from 'prop-types';

const Placeholder = styled.span`
  color: #8e8e93;
  position: absolute;
  left: 25px;
  font-size: ${p => (p.value ? '13px' : '16px')};
  top: ${p => (p.value ? '13px' : '24px')};
  pointer-events: none;
`;

const Input = styled.input`
  flex: 1;
  font-size: 16px;
  color: #212121;
  height: 19px;
  padding-top: 29px;
  padding-bottom: 16px;
  padding-top: ${p => (p.value ? '28px' : '20px')};
  padding-bottom: ${p => (p.value ? '12px' : '20px')};
  padding-left: 22px;
  padding-right: 24px;
  border: 2px solid ${p => (p.error ? 'red !important' : '#efeff4')};
  border-radius: 10px;
  outline: none;

  &:focus {
    border-color: ${p => p.theme.global.colors.primary};
  }
`;

const FormField = ({placeholder, value, onChange, type, error, ...props}) => (
  <Box style={{position: 'relative'}} {...props}>
    {placeholder && <Placeholder value={value}>{placeholder}</Placeholder>}
    <Input type={type} value={value} onChange={onChange} error={error} />
  </Box>
);

FormField.propTypes = {
  type: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.string.isRequired,
  error: PropTypes.bool,
  onChange: PropTypes.func.isRequired,
};

FormField.defaultProps = {
  placeholder: null,
  error: false,
  type: 'text',
};

export default FormField;
