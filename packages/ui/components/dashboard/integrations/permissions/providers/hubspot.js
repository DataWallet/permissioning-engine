import React, {useEffect, useState} from 'react';
import PropTypes from 'prop-types';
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
  useCases,
  hubspotProps,
  onSubmit,
  onCancel,
  onCreateProp,
}) {
  const [useCase, setUseCase] = useState(null);
  const [hubspotProp, setHubspotProp] = useState(null);

  // the next 2 effects manage selecting the right option in both selects
  // it's reset to null when we change id (= go to another page)
  // so that we can select the options matching current settings for this id
  // really not sure about all this
  useEffect(() => {
    setUseCase(null);
    setHubspotProp(null);
  }, [id]);

  useEffect(() => {
    if (!id || !synced || !synced[id]) return;

    const data = synced[id];

    if (!useCase) {
      const foundUseCase = useCases.find(o => o.value === data.useCase);
      setUseCase(foundUseCase);
    }

    if (!hubspotProp) {
      const foundHubspotProp = hubspotProps.find(o => o.value === data.hubspotProp); // prettier-ignore
      setHubspotProp(foundHubspotProp);
    }
  }, [id, synced, useCase, useCases, hubspotProp, hubspotProps]);

  function onCreateOption(label) {
    const property = onCreateProp(label);
    setHubspotProp(property);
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
          disabled={!useCase || !hubspotProp}
          onClick={() => onSubmit(useCase.value, hubspotProp.value, id)}
          primary
          label={
            <FormattedText
              id={`hubspot-sync.submitBtn-${id ? 'edit' : 'create'}`}
              defaultMessage={id ? 'Save' : 'Create'}
              color="white"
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
          value={useCase}
          options={useCases}
          onChange={setUseCase}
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
        <FormattedText
          id="hubspot-sync.hubspot-column-subtitle"
          defaultMessage="You may either select an existing column or start typing the name of a new column."
          margin={{bottom: 'small'}}
        />
        <Select
          isCreatable
          isSearchable
          placeholder="Pick a hubspot column"
          value={hubspotProp}
          options={hubspotProps}
          onChange={setHubspotProp}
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
  hubspotProps: [],
};

SyncPermissionsForm.propTypes = {
  id: PropTypes.string.isRequired,
  useCases: PropTypes.objectOf(PropTypes.shape(useCasesPropTypes)),
  synced: PropTypes.objectOf(PropTypes.shape(syncedPropTypes)),
  hubspotProps: PropTypes.arrayOf(PropTypes.shape(optionPropTypes)),
  onCancel: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
  onCreateProp: PropTypes.func.isRequired,
  // eslint-disable-next-line react/no-unused-prop-types
  onRemoveIntegration: PropTypes.func.isRequired,
};

// eslint-disable-next-line import/prefer-default-export
export const SyncPermissions = withRouter(({synced, history, onDelete}) => {
  return (
    <Box pad={{top: 'large'}}>
      <Configure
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
          history.push(
            `/settings/integrations/permissions/hubspot/sync/permission/${id}`,
          )
        }
        onDataDeleteClick={({id}) => onDelete(id)}
        translationId={SyncBaseId}
        sectionTitle="Sync users permissions with hubspot"
        sectionDescription="Choose how permissions should be synced with your hubspot contacts"
        tipText="Match one of your use cases with a Hubspot contact property"
        addBtnConfig={{
          title: 'Add sync',
          onClick: () =>
            history.push(
              `/settings/integrations/permissions/hubspot/sync/permission`,
            ),
        }}
      />
    </Box>
  );
});

SyncPermissions.propTypes = {
  synced: PropTypes.arrayOf(useCasesPropTypes),
};
