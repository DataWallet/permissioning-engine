import React, {useState, useEffect} from 'react';
import {Route, Redirect} from 'react-router';
import {withRouter} from 'react-router-dom';
import {ACTIONS} from '@datawallet/constants/cosmos';
import {isURL} from 'validator';
import * as R from 'ramda';
import {isLive} from '@datawallet/constants/environment';
import {ADMIN_SERVICE_URL} from '@datawallet/constants/urls';
import DataRequest from '@datawallet/ui/components/dashboard/integrations/data-request';
import {
  DeletionRequests,
  LookupRequests,
  DownloadRequests,
} from '@datawallet/ui/components/dashboard/integrations/data-request/providers/webhooks';
import User from '../../state/user';
import Company from '../../state/company';
import Notification from '../../state/notifications';
import Webhooks from '../../state/providers/webhooks';
import {DATA_REQUESTS_INTEGRATIONS} from '../../utils/integrations';

function WebhooksProvider({match: {params}}) {
  const {requestType} = params;
  const {user} = User.useContainer();
  const {company} = Company.useContainer();
  const {notify} = Notification.useContainer();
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

  const Components = {
    [ACTIONS.DOWNLOAD]: DownloadRequests,
    [ACTIONS.DELETE]: DeletionRequests,
    [ACTIONS.LOOKUP]: LookupRequests,
  };

  let payloadStr = '';
  if (requestType === ACTIONS.LOOKUP) {
    payloadStr += `
  "lookupData": <object[]>,
  "dataUploadUrl": <string>,`;
  } else if (requestType === ACTIONS.DOWNLOAD) {
    payloadStr += `
  "dataPoints": <object[]>,
  "dataUploadUrl": <string>,`;
  }

  const PAYLOAD_EXAMPLE = `\`\`\`json
{
  "requestId": <uuid>,
  "correlationId": <uuid>,
  "userId": <uuid>,
  "action": "${requestType}",${payloadStr}
  "passthrough": <string>
}\`\`\``;

  return (
    <DataRequest
      {...DATA_REQUESTS_INTEGRATIONS.webhooks}
      onSave={
        canSave
          ? () =>
              saveChanges({requestType, url}).then(() =>
                notify({
                  message: 'Webhook configuration updated succesfully!',
                  type: 'SUCCESS',
                }),
              )
          : null
      }
      apiSettings={allApiSettings}
      requestType={requestType}
      onRemoveIntegration={({provider, action}) =>
        removeApiSettings({provider, action})
      }
    >
      <Route
        path="/integrations/requests/webhooks/:requestType?"
        render={({match}) => {
          const Component = Components[match.params.requestType];
          if (!Component) {
            return (
              <Redirect
                to={`/integrations/requests/webhooks/${ACTIONS.DOWNLOAD}`}
              />
            );
          }
          return (
            <Component
              companyName={company.name}
              generatedSuccessURL={`${ADMIN_SERVICE_URL}/webhooks/custom/${company.id}`}
              generatedFailureURL={`${ADMIN_SERVICE_URL}/webhooks/custom/${company.id}`}
              userChosenURL={url}
              inputError={inputError}
              onChangeURL={setUrl}
              payloadExample={PAYLOAD_EXAMPLE}
            />
          );
        }}
      />
    </DataRequest>
  );
}

export default withRouter(WebhooksProvider);
