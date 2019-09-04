import React, {useContext} from 'react';
import Select from 'react-select';
import {ThemeContext} from 'grommet';

/**
 *
 * @typedef {import('react-select/src/Select').Props} SelectProps
 * @typedef {import('react-select/src/types').CommonProps} CommonProps
 *
 * @param {CommonProps & SelectProps} props
 */
export default function AutoComplete(props) {
  const {global: globalTheme} = useContext(ThemeContext);
  const customStyles = {
    multiValue: provided => ({
      ...provided,
      backgroundColor: globalTheme.colors['light-5'],
      borderRadius: 6,
      alignItems: 'center',
    }),
    multiValueLabel: provided => ({
      ...provided,
      fontSize: 14,
      padding: 9,
      color: globalTheme.colors['dark-2'],
    }),
    multiValueRemove: provided => ({
      ...provided,
      ':hover': {backgroundColor: 'inherit', color: 'inherit'},
    }),
    control: (provided, state) => ({
      ...provided,
      minHeight: 64,
      borderWidth: 2,
      borderRadius: 10,
      boxShadow: 'none',
      borderColor: state.isFocused
        ? globalTheme.colors.primary
        : globalTheme.colors['light-5'],
      '&:hover': {borderColor: globalTheme.colors.primary},
    }),
  };

  return <Select styles={customStyles} {...props} menuPlacement="auto" />;
}
