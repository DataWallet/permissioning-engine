import React, {useState, useEffect} from 'react';
import {Route} from 'react-router';
import {withRouter} from 'react-router-dom';
import isURL from 'validator/lib/isURL';
import * as R from 'ramda';
import {isLive} from '@datawallet/constants/environment';
import {ADMIN_SERVICE_URL} from '@datawallet/constants/urls';
import PermissionsContainer from '@datawallet/ui/components/dashboard/integrations/permissions';
import Permissions from '@datawallet/ui/components/dashboard/integrations/permissions/providers/webhooks';
import {Box} from 'grommet';
import User from '../../state/user';
import Company from '../../state/company';
import Webhooks from '../../state/providers/webhooks';
import {USER_PERMISSIONS_INTEGRATIONS} from '../../utils/integrations';

function WebhooksProvider({onSave, onRemove}) {
  const requestType = 'permissions';
  const {user} = User.useContainer();
  const {company} = Company.useContainer();
  const {
    saving,
    apiSettings,
    allApiSettings,
    saveChanges,
    fetchApiSettings,
    removeApiSettings,
  } = Webhooks.useContainer();
  const [url, setUrl] = useState('');
  const [inputError, setInputError] = useState(null);

  const canSave =
    !saving &&
    url &&
    url !== R.path([requestType, 'url'], apiSettings) &&
    !inputError;

  useEffect(() => {
    fetchApiSettings();
  }, [fetchApiSettings]);

  useEffect(() => {
    setUrl(R.defaultTo('', R.path([requestType, 'url'], apiSettings)));
  }, [apiSettings, requestType]);

  useEffect(() => {
    const valid = !url || isURL(url, isLive ? null : {require_tld: false});
    setInputError(valid ? null : 'Not a valid URL');
  }, [url]);

  if (!user) {
    return null;
  }

  const PAYLOAD_EXAMPLE = `{
  "optIn": boolean, // whether or not the permission has been opted-in or opted-out
  "useCaseId": boolean, // UUID of the use-case
  "userId": string, // UUID corresponding to a user, if available
  "passthrough": string // signed JWT with one of the public keys available here: ${ADMIN_SERVICE_URL}/auth/certs
}`;

  const onSaveIntegration = canSave
    ? () => saveChanges({requestType, url}).then(onSave)
    : null;

  return (
    <PermissionsContainer
      {...USER_PERMISSIONS_INTEGRATIONS.webhooks}
      onSave={onSaveIntegration}
      apiSettings={allApiSettings}
      requestType={requestType}
      onRemoveIntegration={({provider, action}) =>
        removeApiSettings({provider, action}).then(onRemove)
      }
    >
      <Route
        path="/settings/integrations/permissions/webhooks"
        render={() => {
          return (
            <Box>
              <Permissions
                companyName={company.name}
                userChosenURL={url}
                inputError={inputError}
                onChangeURL={setUrl}
                payloadExample={PAYLOAD_EXAMPLE}
                responseURL={`${ADMIN_SERVICE_URL}/webhooks/custom/${company.id}`}
              />
            </Box>
          );
        }}
      />
    </PermissionsContainer>
  );
}

export default withRouter(WebhooksProvider);
