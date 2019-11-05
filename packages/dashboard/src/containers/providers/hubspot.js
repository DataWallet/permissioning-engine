import React from 'react';

import {Route, Redirect} from 'react-router';
import {withRouter} from 'react-router-dom';
import Permissions from '@datawallet/ui/components/dashboard/integrations/permissions';
import {
  SyncPermissions,
  SyncPermissionsForm,
} from '@datawallet/ui/components/dashboard/integrations/permissions/providers/hubspot';
import Hubspot from '../../state/providers/hubspot';
import {USER_PERMISSIONS_INTEGRATIONS} from '../../utils/integrations';

function HubspotProvider({history}) {
  const {
    saving,
    canSave,
    detailedSynced,
    hubspotColumns,
    customColumns,
    useCases,
    onSubmitSync,
    onDeleteSync,
    onSaveSync,
    onCreateColumn,
  } = Hubspot.useContainer();

  function goBack() {
    history.push('/integrations/hubspot/sync');
  }

  function onSubmit(useCase, column, id) {
    onSubmitSync(useCase, column, id);
    goBack();
  }

  return (
    <Permissions
      {...USER_PERMISSIONS_INTEGRATIONS.hubspot}
      onSave={canSave ? onSaveSync : null}
      requestType
    >
      <Redirect
        exact
        from="/integrations/hubspot"
        to="/integrations/hubspot/sync"
      />

      <Route
        index
        exact
        path="/integrations/hubspot/sync"
        render={() => (
          <SyncPermissions
            synced={detailedSynced}
            disabled={saving}
            onDelete={onDeleteSync}
          />
        )}
      />

      <Route
        path="/integrations/hubspot/sync/permission/:id?"
        render={({match}) => (
          <SyncPermissionsForm
            id={match.params.id}
            synced={detailedSynced}
            useCases={useCases}
            hubspotColumns={hubspotColumns}
            customColumns={customColumns}
            disabled={saving}
            onCreateColumn={onCreateColumn}
            onCancel={goBack}
            onSubmit={onSubmit}
          />
        )}
      />
    </Permissions>
  );
}

export default withRouter(HubspotProvider);
