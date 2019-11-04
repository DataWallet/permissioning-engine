import React, {useState, useEffect, useMemo} from 'react';
import PropTypes from 'prop-types';
import values from 'lodash/values';
import {withRouter} from 'react-router';
import {Box} from 'grommet';

import Button from '../../../../button';
import FormattedText from '../../../../formatted-text';
import FormField from '../../../../form-field';
import Select from '../../../../select';
import Configure from '../../../../../screens/admin/configure';
import DataBox from '../../../../../screens/admin/configure/data-box';

const SyncBaseId = `integrations.providers.hubspot.sync`;

export function SyncPermissionsForm({
  id,
  synced,
  useCases,
  onSubmit,
  onCancel,
}) {
  const [selectedUseCase, selectUseCase] = useState(null);
  const [hubspotColumn, setHubspotColumn] = useState('');

  const options = useMemo(() => {
    if (!useCases) return [];

    return values(useCases).map(useCase => ({
      value: useCase.id,
      label: useCase.title,
    }));
  }, [useCases]);

  useEffect(() => {
    if (id && synced) {
      const data = synced[id];
      const option = options.find(o => o.value === data.selectedUseCase);

      setHubspotColumn(synced[id].hubspotColumn);
      selectUseCase(option);
    }
  }, [id, synced, options]);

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
          disabled={!selectedUseCase || !hubspotColumn}
          onClick={() => onSubmit(selectedUseCase.value, hubspotColumn, id)}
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
          name="useCases"
          value={selectedUseCase}
          onChange={selectUseCase}
          options={options}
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
        <FormField
          value={hubspotColumn}
          name="hubspot-column"
          onChange={e => setHubspotColumn(e.target.value)}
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

SyncPermissionsForm.defaultProps = {
  useCases: {},
  synced: {},
};

SyncPermissionsForm.propTypes = {
  id: PropTypes.string.isRequired,
  useCases: PropTypes.objectOf(PropTypes.shape(useCasesPropTypes)),
  synced: PropTypes.objectOf(PropTypes.shape(syncedPropTypes)),
  onCancel: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
};

// eslint-disable-next-line import/prefer-default-export
export const SyncPermissions = withRouter(({synced, history, onDelete}) => {
  return (
    <Configure
      locked
      configBoxId="hubspot-sync"
      data={synced}
      dataDisplayOrder={Object.keys(synced)}
      dataComponent={props => (
        <DataBox
          deleteConfirmationText="Are you sure you want to delete this sync?"
          {...props}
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
  );
});

SyncPermissions.propTypes = {
  synced: PropTypes.arrayOf(useCasesPropTypes),
};
