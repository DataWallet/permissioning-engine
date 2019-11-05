import React, {useState, useEffect, useMemo} from 'react';
import PropTypes from 'prop-types';
import values from 'lodash/values';
import {withRouter} from 'react-router';
import {Box} from 'grommet';

import Button from '../../../../button';
import FormattedText from '../../../../formatted-text';
import Select from '../../../../select';
import Configure from '../../../../../screens/admin/configure';
import DataBox from '../../../../../screens/admin/configure/data-box';

const SyncBaseId = `integrations.providers.hubspot.sync`;

export function SyncPermissionsForm({
  id,
  synced,
  hubspotColumns,
  customColumns,
  useCases,
  onSubmit,
  onCancel,
  onCreateColumn,
}) {
  const [selectedUseCase, selectUseCase] = useState(null);
  const [selectedHubspotColumn, selectHubspotColumn] = useState(null);

  const useCaseOptions = useMemo(() => {
    if (!useCases) return [];

    return values(useCases).map(useCase => ({
      value: useCase.id,
      label: useCase.title,
    }));
  }, [useCases]);

  const columnOptions = [...hubspotColumns, ...customColumns];

  useEffect(() => {
    if (id && synced) {
      const data = synced[id];

      const useCase = useCaseOptions.find(o => o.value === data.useCase);
      const column = columnOptions.find(o => o.value === data.hubspotColumn);

      selectUseCase(useCase);
      selectHubspotColumn(column);
    }
  }, [id, synced, useCaseOptions, columnOptions]);

  function onCreateOption(label) {
    const column = onCreateColumn(label);
    selectHubspotColumn(column);
  }

  return (
    <Box pad={{bottom: 'small'}}>
      <Box
        direction="row"
        border={{side: 'bottom', color: 'light-2'}}
        pad={{horizontal: 'large', top: 'large', bottom: 'medium'}}
      >
        <FormattedText
          id={`hubspot-sync.title-${id ? 'edit' : 'create'}`}
          defaultMessage={id ? 'Edit Sync' : 'New Sync'}
          size="xxlarge"
          weight={500}
        />
        <Button
          onClick={onCancel}
          outline
          label={
            <FormattedText
              id="hubspot-sync.cancelBtn"
              defaultMessage="Cancel"
            />
          }
          margin={{left: 'auto', right: 'small'}}
        />
        <Button
          disabled={!selectedUseCase || !selectedHubspotColumn}
          onClick={() =>
            onSubmit(selectedUseCase.value, selectedHubspotColumn.value, id)
          }
          primary
          label={
            <FormattedText
              id={`hubspot-sync.submitBtn-${id ? 'edit' : 'create'}`}
              defaultMessage={id ? 'Save' : 'Create'}
              color="light-1"
            />
          }
        />
      </Box>
      <Box pad={{horizontal: 'large', vertical: 'medium'}}>
        <FormattedText
          id="hubspot-sync.use-case-title"
          defaultMessage="Your use case"
          size="large"
          weight={500}
          margin={{bottom: 'small'}}
        />
        <Select
          isSearchable
          placeholder="Pick a use-case"
          value={selectedUseCase}
          options={useCaseOptions}
          onChange={selectUseCase}
        />
      </Box>
      <Box
        margin={{bottom: 'medium'}}
        pad={{horizontal: 'large', vertical: 'medium'}}
      >
        <FormattedText
          id="hubspot-sync.hubspot-column-title"
          defaultMessage="The corresponding column in Hubspot"
          size="large"
          weight={500}
          margin={{bottom: 'small'}}
        />
        <Select
          isCreatable
          isSearchable
          placeholder="Pick a hubspot column"
          value={selectedHubspotColumn}
          options={columnOptions}
          onChange={selectHubspotColumn}
          onCreateOption={onCreateOption}
        />
      </Box>
    </Box>
  );
}

const useCasesPropTypes = {
  id: PropTypes.string,
  title: PropTypes.string,
  description: PropTypes.string,
};
const syncedPropTypes = {
  id: PropTypes.string,
  column: PropTypes.string,
  title: PropTypes.string,
  description: PropTypes.string,
};
const optionPropTypes = {
  name: PropTypes.string,
  value: PropTypes.string,
};

SyncPermissionsForm.defaultProps = {
  synced: {},
  useCases: {},
  hubspotColumns: [],
  customColumns: [],
};

SyncPermissionsForm.propTypes = {
  id: PropTypes.string.isRequired,
  useCases: PropTypes.objectOf(PropTypes.shape(useCasesPropTypes)),
  synced: PropTypes.objectOf(PropTypes.shape(syncedPropTypes)),
  hubspotColumns: PropTypes.arrayOf(PropTypes.shape(optionPropTypes)),
  customColumns: PropTypes.arrayOf(PropTypes.shape(optionPropTypes)),
  onCancel: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onCreateColumn: PropTypes.func.isRequired,
};

// eslint-disable-next-line import/prefer-default-export
export const SyncPermissions = withRouter(({synced, history, onDelete}) => {
  return (
    <Box pad={{top: 'large'}}>
      <Configure
        locked
        plain
        configBoxId="hubspot-sync"
        data={synced}
        dataDisplayOrder={Object.keys(synced)}
        dataComponent={props => (
          <DataBox
            {...props}
            deleteConfirmationText="Are you sure you want to delete this sync?"
            id={props.id.toString()}
          />
        )}
        onDataEditClick={({id}) =>
          history.push(`/integrations/hubspot/sync/permission/${id}`)
        }
        onDataDeleteClick={({id}) => onDelete(id)}
        translationId={SyncBaseId}
        sectionTitle="Sync users permissions with hubspot"
        sectionDescription="Choose how permissions should be synced with your hubspot contacts"
        tipText="Match one of your use cases with a Hubspot contact property"
        addBtnConfig={{
          title: 'Add sync',
          onClick: () => history.push(`/integrations/hubspot/sync/permission`),
        }}
      />
    </Box>
  );
});

SyncPermissions.propTypes = {
  synced: PropTypes.arrayOf(useCasesPropTypes),
};
