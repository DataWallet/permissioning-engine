import React, {Fragment} from 'react';
import styled from 'styled-components';
import PropTypes from 'prop-types';
import {Box, Text} from 'grommet';
import {Close} from 'grommet-icons';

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
  border: 2px solid
    ${p => (p.error ? 'red !important' : p.theme.global.colors['dark-4'])};
  border-radius: 10px;
  outline: none;

  &:focus {
    border-color: ${p => p.theme.global.colors.primary};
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
  onChange,
  type,
  error,
  onRemove,
  ...props
}) => (
  <Fragment>
    <Box style={{position: 'relative'}} {...props}>
      {placeholder && <Placeholder value={value}>{placeholder}</Placeholder>}
      <Input type={type} value={value} onChange={onChange} error={error} />
      {onRemove && <Remove onClick={onRemove} />}
    </Box>

    {error && typeof error === 'string' && (
      <Text color="red" margin={{left: 'small', top: 'small'}}>
        {error}
      </Text>
    )}
  </Fragment>
);

FormField.propTypes = {
  type: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.string.isRequired,
  error: PropTypes.bool,
  onChange: PropTypes.func.isRequired,
  onRemove: PropTypes.func,
};

FormField.defaultProps = {
  placeholder: null,
  error: false,
  type: 'text',
  onRemove: null,
};

export default FormField;
