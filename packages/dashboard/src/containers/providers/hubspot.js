import React, {useEffect} from 'react';

import {Route, Redirect} from 'react-router';
import {withRouter} from 'react-router-dom';
import Permissions from '@datawallet/ui/components/dashboard/integrations/permissions';
import {
  SyncPermissions,
  SyncPermissionsForm,
} from '@datawallet/ui/components/dashboard/integrations/permissions/providers/hubspot';
import Hubspot from '../../state/providers/hubspot';
import Webhooks from '../../state/providers/webhooks';
import {USER_PERMISSIONS_INTEGRATIONS} from '../../utils/integrations';

function HubspotProvider({history, onSave}) {
  const {
    saving,
    canSave,
    synced,
    hubspotProps,
    customProps,
    useCases,
    onSubmitSynced,
    onDeleteSynced,
    onSaveSynced,
    onCreateProp,
    fetchApiSettings,
    fetchAllUseCases,
    fetchHubspotProps,
  } = Hubspot.useContainer();
  const {allApiSettings} = Webhooks.useContainer();

  useEffect(() => {
    fetchApiSettings('hubspot');
  }, [fetchApiSettings]);

  useEffect(() => {
    fetchAllUseCases();
  }, [fetchAllUseCases]);

  useEffect(() => {
    fetchHubspotProps();
  }, [fetchHubspotProps]);

  function goBack() {
    history.push('/settings/integrations/permissions/hubspot/sync');
  }

  function onSubmit(useCase, column, id) {
    onSubmitSynced(useCase, column, id);
    goBack();
  }

  return (
    <Permissions
      {...USER_PERMISSIONS_INTEGRATIONS.hubspot}
      onSave={canSave ? () => onSaveSynced().then(onSave) : null}
      requestType
      apiSettings={allApiSettings}
    >
      <Redirect
        exact
        from="/settings/integrations/permissions/hubspot"
        to="/settings/integrations/permissions/hubspot/sync"
      />

      <Route
        index
        exact
        path="/settings/integrations/permissions/hubspot/sync"
        render={() => (
          <SyncPermissions
            synced={synced}
            disabled={saving}
            onDelete={onDeleteSynced}
          />
        )}
      />

      <Route
        path="/settings/integrations/permissions/hubspot/sync/permission/:id?"
        render={({match}) => (
          <SyncPermissionsForm
            id={match.params.id}
            synced={synced}
            useCases={useCases}
            hubspotProps={hubspotProps}
            customProps={customProps}
            disabled={saving}
            onCreateProp={onCreateProp}
            onCancel={goBack}
            onSubmit={onSubmit}
          />
        )}
      />
    </Permissions>
  );
}

export default withRouter(HubspotProvider);
