import React, {useContext, useState, useEffect} from 'react';
import {Box, CheckBox, Text, ThemeContext} from 'grommet';
import {Checkmark} from 'grommet-icons';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import usePrevious from '../../hooks/use-previous';
import Button from '../button';
import FormattedText from '../formatted-text';
import {DatawalletIcon} from './block-chain-icon';

const TextBox = styled(Box)`
  max-width: 70%;
`;

const DataPointGroups = ({
  dataPointGroups,
  onChange,
  onDeleteSelected,
  onDownloadSelected,
  fetching,
}) => {
  const previousFetching = usePrevious(fetching);
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    if (previousFetching && !fetching) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    }
  }, [previousFetching, fetching]);

  const allSelected = dataPointGroups.every(x => x.selected);
  const selectedIds = dataPointGroups.filter(x => x.selected).map(x => x.id);
  const {global: globalTheme} = useContext(ThemeContext);

  return (
    <Box flex={{grow: 1}}>
      <Box
        border={{side: 'horizontal', color: 'light-2'}}
        pad={{horizontal: 'large', vertical: 'medium'}}
        direction="row"
        justify="end"
        background="light-1"
      >
        <Button
          plain
          onClick={() => onChange(dataPointGroups.map(x => x.id))}
          label={
            <FormattedText
              id={
                allSelected
                  ? 'data-point-group.deselect'
                  : 'data-point-group.select'
              }
              defaultMessage={allSelected ? 'Deselect All' : 'Select All'}
              color="primary"
            />
          }
        />
      </Box>
      {dataPointGroups.map(dataPointGroup => (
        <Box
          direction="row"
          pad={{horizontal: 'large', vertical: 'small'}}
          border={{side: 'bottom', color: 'light-2'}}
          key={dataPointGroup.heading}
          justify="between"
          align="start"
        >
          <Box flex="grow">
            <TextBox
              margin={{vertical: 'small'}}
              pad={{bottom: 'small', top: 'medium'}}
              flex={{grow: 3}}
            >
              <Text size="large" weight={500} margin={{bottom: 'small'}}>
                {dataPointGroup.name}
              </Text>
              <Text color="dark-2">{dataPointGroup.description}</Text>
            </TextBox>
          </Box>
          <Box flex={{shrink: 0}} pad={{top: 'large'}}>
            <CheckBox
              disabled={fetching}
              checked={dataPointGroup.selected}
              onChange={() => onChange([dataPointGroup.id])}
              color="primary"
            />
          </Box>
        </Box>
      ))}
      <Box
        pad={{horizontal: 'large', vertical: 'large'}}
        direction="row"
        justify="end"
        gap="medium"
      >
        {(fetching || saved) && (
          <Button
            plain
            icon={
              fetching ? (
                <DatawalletIcon
                  loading={fetching}
                  fill={globalTheme.colors.primary}
                />
              ) : (
                <Checkmark color={globalTheme.colors.primary} />
              )
            }
          />
        )}
        <Button
          outline
          disabled={selectedIds.length === 0 || fetching}
          label={
            <FormattedText
              id="data-point-group.delete-btn"
              defaultMessage="Delete selected"
              color="dark-2"
              size="large"
            />
          }
          onClick={() => onDeleteSelected(selectedIds)}
        />
        <Button
          primary
          disabled={selectedIds.length === 0 || fetching}
          label={
            <FormattedText
              id="data-point-group.download-btn"
              defaultMessage="Download selected"
              color="light-1"
              size="large"
            />
          }
          onClick={() => onDownloadSelected(selectedIds)}
        />
      </Box>
    </Box>
  );
};

DataPointGroups.defaultProps = {
  fetching: false,
};

DataPointGroups.propTypes = {
  onChange: PropTypes.func.isRequired,
  onDownloadSelected: PropTypes.func.isRequired,
  onDeleteSelected: PropTypes.func.isRequired,
  fetching: PropTypes.bool,
  dataPointGroups: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      heading: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      selected: PropTypes.bool.isRequired,
    }),
  ).isRequired,
};

export default DataPointGroups;
