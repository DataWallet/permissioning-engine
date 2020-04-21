import React, {useState} from 'react';
import PropTypes from 'prop-types';
import {Box, Text, Layer, TextInput, Button as GrommetButton} from 'grommet';
import styled from 'styled-components';
import Button from '../button';
import {AddIcon, DeleteIcon, SearchIcon} from '../icons';

const StyledLayer = styled(Layer)`
  width: 480px;
  border-radius: 20px;
`;
const StyledGrommetButton = styled(GrommetButton)`
  outline: none;
  box-shadow: none;
  &:hover {
    background: ${props => props.theme.global.colors.primary};
    color: #fff;
  }
  border-bottom: 1px solid ${props => props.theme.global.colors['light-1']};
`;

const StyledInput = styled(TextInput)`
  border: none;
  outline: none;
  box-shadow: none;
  font-family: GT-America-Standard;
  font-weight: 400;
  font-size: ${props => props.theme.text.small.size};
`;
const Row = ({row, onDeleteClick}) => {
  return (
    <Box
      pad={{vertical: 'medium', horizontal: 'medium'}}
      border={{side: 'bottom', color: 'light-2'}}
      direction="row"
      justify="between"
    >
      <Text color="dark-1">{row.title}</Text>
      <Box width="50px" height="30px">
        <Button
          onClick={() => onDeleteClick(row)}
          plain
          label={<DeleteIcon color="light-2" />}
        />
      </Box>
    </Box>
  );
};

Row.propTypes = {
  row: PropTypes.shape({title: PropTypes.string.isRequired}).isRequired,
  onDeleteClick: PropTypes.func.isRequired,
};
export default function DataDropdown({
  data,
  dataTitle,
  dataDescription,
  addBtnTitle,
  onDeleteClick,
  onSelect,
  onSearchChange,
  searchEnteries,
  searchValue,
  noDataFoundText,
}) {
  const [showAddModal, setAddModal] = useState(false);
  return (
    <Box border={{color: 'light-2'}} round="10px">
      <Box
        pad={{vertical: 'medium', horizontal: 'medium'}}
        border={{side: 'bottom', color: 'light-2'}}
      >
        <Text weight={500} color="dark-1">
          {dataTitle}
        </Text>

        <Text color="dark-4" size="small">
          {dataDescription}
        </Text>
      </Box>
      <Box>
        {data.length === 0 && (
          <Box
            pad={{vertical: 'medium', horizontal: 'medium'}}
            border={{side: 'bottom', color: 'light-3'}}
          >
            <Text color="dark-2" size="small">
              There are no data. Please add by clicking the button below.
            </Text>
          </Box>
        )}
        {data.map(d => (
          <Row row={d} onDeleteClick={onDeleteClick} />
        ))}
      </Box>
      <Box>
        <Box width="240px">
          <Button
            icon={<AddIcon color="primary" />}
            plain
            label={<Text color="primary">{addBtnTitle}</Text>}
            onClick={() => setAddModal(true)}
          />
        </Box>
      </Box>
      {showAddModal && (
        <StyledLayer onClickOutside={() => setAddModal(false)}>
          <Box round="18px">
            <Box
              border={{side: 'bottom', color: 'light-1'}}
              pad={{vertical: 'medium', horizontal: 'small'}}
            >
              <Box direction="row">
                <Box justify="center" pad={{left: 'xsmall'}}>
                  <SearchIcon width="18px" height="18px" />
                </Box>
                <StyledInput
                  name="entry"
                  onChange={onSearchChange}
                  value={searchValue}
                  placeholder={
                    <Text
                      size="xsmall"
                      margin={{left: 'medium'}}
                      color="dark-4"
                    >
                      Find a {addBtnTitle}
                    </Text>
                  }
                />
              </Box>
            </Box>
            <Box
              height="360px"
              style={{overflow: 'scroll'}}
              pad={{bottom: 'medium'}}
            >
              {searchEnteries.length === 0 && (
                <Box justify="center" align="center" height="100%">
                  <Text color="primary">Not found</Text>
                  <Text size="small">{noDataFoundText}</Text>
                </Box>
              )}
              {searchEnteries.map(entry => (
                <StyledGrommetButton
                  plain
                  onClick={() => {
                    onSelect(entry);
                    onSearchChange({target: {value: ''}});
                    setAddModal(false);
                  }}
                  label={
                    <Box pad={{vertical: 'medium', horizontal: 'medium'}}>
                      <Text size="small">{entry.title}</Text>
                    </Box>
                  }
                />
              ))}
            </Box>
          </Box>
        </StyledLayer>
      )}
    </Box>
  );
}

DataDropdown.defaultProps = {
  data: [],
  searchValue: '',
  searchEnteries: [],
};
DataDropdown.propTypes = {
  data: PropTypes.arrayOf(PropTypes.object),
  dataTitle: PropTypes.string.isRequired,
  dataDescription: PropTypes.string.isRequired,
  addBtnTitle: PropTypes.string.isRequired,
  onDeleteClick: PropTypes.func.isRequired,
  onSelect: PropTypes.func.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  searchEnteries: PropTypes.arrayOf(PropTypes.string),
  searchValue: PropTypes.string,
  noDataFoundText: PropTypes.string.isRequired,
};
