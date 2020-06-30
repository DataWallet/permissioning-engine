import React, {useState, useEffect} from 'react';
import {Route, Redirect} from 'react-router';
import {withRouter} from 'react-router-dom';
import {ACTIONS} from '@datawallet/constants/cosmos';
import isURL from 'validator/lib/isURL';
import * as R from 'ramda';
import {isLive} from '@datawallet/constants/environment';
import {ADMIN_SERVICE_URL} from '@datawallet/constants/urls';
import DataRequest from '@datawallet/ui/components/dashboard/integrations/data-request';
import {
  DeletionRequests,
  LookupRequests,
  DownloadRequests,
  DoNotSellRequests,
  RectifyRequests,
} from '@datawallet/ui/components/dashboard/integrations/data-request/providers/webhooks';
import User from '../../state/user';
import Company from '../../state/company';
import Webhooks from '../../state/providers/webhooks';
import {DATA_REQUESTS_INTEGRATIONS} from '../../utils/integrations';

function WebhooksProvider({match: {params}, onSave, onRemove}) {
  const {requestType} = params;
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

  const Components = {
    [ACTIONS.DOWNLOAD]: DownloadRequests,
    [ACTIONS.DELETE]: DeletionRequests,
    [ACTIONS.LOOKUP]: LookupRequests,
    [ACTIONS.DO_NOT_SELL]: DoNotSellRequests,
    [ACTIONS.RECTIFY]: RectifyRequests,
  };

  let payloadStr = '';
  if (requestType === ACTIONS.LOOKUP) {
    payloadStr += `
  "dataUploadUrl": string,`;
  } else if (requestType === ACTIONS.DOWNLOAD) {
    payloadStr += `
  "dataPoints": {
    "name": string,
    "dataPointId": string, // UUID used internally
    "externalId?": string // ID defined in during the creation or editing of a data-object
  }[],
  "dataUploadUrl": string,`;
  } else if (requestType === ACTIONS.DO_NOT_SELL) {
    payloadStr += `
  "dataPoints": {
    "name": string,
    "dataPointId": string, // UUID used internally
    "externalId?": string // ID defined in during the creation or editing of a data-object
  }[],`;
  } else if (requestType === ACTIONS.DO_NOT_SELL) {
    payloadStr += `
  "dataPoints": {
    "name": string,
    "dataPointId": string, // UUID used internally
    "externalId?": string // ID defined in during the creation or editing of a data-object
  }[],`;
  }

  const PAYLOAD_EXAMPLE = `{
  "requestId": string, // UUID corresponding to this request
  "userId?": string, // UUID corresponding to a user, if available
  "lookupData": { // ALL the information provided by the user directly
    "emails?": string[],
    "phones?": string[],
    "identity?": {
      "firstName": string,
      "middleNames": string[],
      "lastName": string,
    },
    "addresses?": object[],
    "rectify?": string
  },
  "action": "${requestType}",${payloadStr}
  "passthrough": string // signed JWT with one of the public keys available here: ${ADMIN_SERVICE_URL}/auth/certs
}`;

  return (
    <DataRequest
      {...DATA_REQUESTS_INTEGRATIONS.webhooks}
      onSave={
        canSave ? () => saveChanges({requestType, url}).then(onSave) : null
      }
      apiSettings={allApiSettings}
      requestType={requestType}
      onRemoveIntegration={({provider, action}) =>
        removeApiSettings({provider, action}).then(onRemove)
      }
    >
      <Route
        path="/settings/integrations/requests/webhooks/:requestType?"
        render={({match}) => {
          const Component = Components[match.params.requestType];
          if (!Component) {
            return (
              <Redirect
                to={`/settings/integrations/requests/webhooks/${ACTIONS.DOWNLOAD}`}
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
