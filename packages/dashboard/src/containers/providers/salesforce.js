import React, {useState, useEffect} from 'react';
import {Route, Redirect} from 'react-router';
import {withRouter} from 'react-router-dom';
import {ACTIONS} from '@datawallet/constants/cosmos';
import * as R from 'ramda';
import DataRequest from '@datawallet/ui/components/dashboard/integrations/data-request';
import {
  DeletionRequests,
  LookupRequests,
  DownloadRequests,
} from '@datawallet/ui/components/dashboard/integrations/data-request/providers/salesforce';
import User from '../../state/user';
import Salesforce from '../../state/providers/salesforce';
import {DATA_REQUESTS_INTEGRATIONS} from '../../utils/integrations';

function SalesforceProvider({match: {params}}) {
  const {requestType} = params;
  const {user} = User.useContainer();
  const {
    saving,
    statuses,
    apiSettings,
    allApiSettings,
    saveChanges,
    removeApiSettings,
    fetchStatuses,
    fetchApiSettings,
  } = Salesforce.useContainer();

  const [taskPrefix, setTaskPrefix] = useState('');
  const [initialStatus, setInitialStatus] = useState('');
  const [finalStatus, setFinalStatus] = useState('');
  const [successStatus, setSuccessStatus] = useState('');
  const [failureStatus, setFailureStatus] = useState('');

  const shouldSaveTaskPrefix =
    taskPrefix && taskPrefix !== apiSettings[requestType].taskPrefix;
  const shouldSaveInitialStatus =
    initialStatus && initialStatus !== apiSettings[requestType].initialStatus;
  const shouldSaveFinalStatus =
    finalStatus && finalStatus !== apiSettings[requestType].finalStatus;
  const shouldSaveSuccessStatus =
    successStatus && successStatus !== apiSettings[requestType].successStatus;
  const shouldSaveFailureStatus =
    failureStatus && failureStatus !== apiSettings[requestType].failureStatus;

  const canSave =
    !saving &&
    (shouldSaveTaskPrefix ||
      shouldSaveInitialStatus ||
      shouldSaveFinalStatus ||
      shouldSaveSuccessStatus ||
      shouldSaveFailureStatus);

  useEffect(() => {
    fetchApiSettings();
  }, [fetchApiSettings]);

  useEffect(() => {
    fetchStatuses();
  }, [fetchStatuses]);

  useEffect(() => {
    if (!apiSettings || !apiSettings[requestType]) {
      setTaskPrefix('');
      setInitialStatus('');
      setFinalStatus('');
      setSuccessStatus('');
      setFailureStatus('');
      return;
    }

    setTaskPrefix(apiSettings[requestType].taskPrefix || '');
    setInitialStatus(apiSettings[requestType].initialStatus || '');
    setFinalStatus(apiSettings[requestType].finalStatus || '');
    setSuccessStatus(apiSettings[requestType].successStatus || '');
    setFailureStatus(apiSettings[requestType].failureStatus || '');
  }, [apiSettings, requestType]);

  if (!user) {
    return null;
  }

  function onChangeTaskPrefix(prefix = '') {
    setTaskPrefix(prefix);
  }

  function onSave() {
    saveChanges({
      requestType,
      taskPrefix,
      initialStatus,
      finalStatus,
      successStatus,
      failureStatus,
    });
  }

  function onChange(type) {
    switch (type) {
      case 'prefix':
        return R.pipe(
          R.path(['target', 'value']),
          onChangeTaskPrefix,
        );
      case 'initial':
        return R.pipe(
          R.path(['value']),
          setInitialStatus,
        );
      case 'final':
        return R.pipe(
          R.path(['value']),
          setFinalStatus,
        );
      case 'success':
        return R.pipe(
          R.path(['value']),
          setSuccessStatus,
        );
      case 'failure':
        return R.pipe(
          R.path(['value']),
          setFailureStatus,
        );
      default:
        throw Error(`no action defined for type ${type}`);
    }
  }

  const Components = {
    [ACTIONS.DOWNLOAD]: DownloadRequests,
    [ACTIONS.DELETE]: DeletionRequests,
    [ACTIONS.LOOKUP]: LookupRequests,
  };

  return (
    <DataRequest
      {...DATA_REQUESTS_INTEGRATIONS.salesforce}
      onSave={!canSave ? null : onSave}
      requestType={requestType}
      apiName="salesforce"
      apiSettings={allApiSettings}
      onRemoveIntegration={({provider, action}) =>
        removeApiSettings({provider, action})
      }
    >
      <Route
        path="/integrations/requests/salesforce/:requestType?"
        render={({match}) => {
          const Component = Components[match.params.requestType];
          if (!Component) {
            return (
              <Redirect
                to={`/integrations/requests/salesforce/${ACTIONS.DOWNLOAD}`}
              />
            );
          }
          return (
            <Component
              onChange={onChange}
              statuses={statuses}
              taskPrefix={taskPrefix}
              finalStatus={finalStatus}
              initialStatus={initialStatus}
              successStatus={successStatus}
              failureStatus={failureStatus}
              disabled={saving}
            />
          );
        }}
      />
    </DataRequest>
  );
}

export default withRouter(SalesforceProvider);
