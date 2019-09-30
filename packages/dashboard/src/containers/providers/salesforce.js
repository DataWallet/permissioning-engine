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
import usePrevious from '@datawallet/ui/hooks/use-previous';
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
    saveChanges,
    fetchStatuses,
    fetchApiSettings,
  } = Salesforce.useContainer();

  const [taskPrefix, setTaskPrefix] = useState(null);
  const prevTaskPrefix = usePrevious(taskPrefix);
  const [selectedInitialStatus, setSelectedInitialStatus] = useState(null);
  const [selectedFinalStatus, setSelectedFinalStatus] = useState(null);
  const [selectedSuccessStatus, setSelectedSuccessStatus] = useState(null);
  const [selectedFailureStatus, setSelectedFailureStatus] = useState(null);

  const shouldSaveTaskPrefix =
    taskPrefix && taskPrefix !== apiSettings[requestType].taskPrefix;
  const shouldSaveInitialStatus =
    selectedInitialStatus &&
    selectedInitialStatus !== apiSettings[requestType].selectedInitialStatus;
  const shouldSaveFinalStatus =
    selectedFinalStatus &&
    selectedFinalStatus !== apiSettings[requestType].selectedFinalStatus;
  const shouldSaveSuccessStatus =
    selectedSuccessStatus &&
    selectedSuccessStatus !== apiSettings[requestType].selectedSuccessStatus;
  const shouldSaveFailureStatus =
    selectedFailureStatus &&
    selectedFailureStatus !== apiSettings[requestType].selectedFailureStatus;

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
    if (taskPrefix && taskPrefix !== prevTaskPrefix) {
      fetchStatuses(taskPrefix);
    }
  }, [taskPrefix, prevTaskPrefix, fetchStatuses]);

  useEffect(() => {
    if (!apiSettings || !apiSettings[requestType]) {
      setTaskPrefix(null);
      setSelectedInitialStatus(null);
      setSelectedFinalStatus(null);
      setSelectedSuccessStatus(null);
      setSelectedFailureStatus(null);
      return;
    }
    setTaskPrefix(apiSettings[requestType].taskPrefix);
    setSelectedInitialStatus(apiSettings[requestType].selectedInitialStatus);
    setSelectedFinalStatus(apiSettings[requestType].selectedFinalStatus);
    setSelectedSuccessStatus(apiSettings[requestType].selectedSuccessStatus);
    setSelectedFailureStatus(apiSettings[requestType].selectedFailureStatus);
  }, [apiSettings, requestType]);

  if (!user) {
    return null;
  }

  function onChangeTaskPrefix(prefix) {
    setTaskPrefix(prefix);
    setSelectedInitialStatus(null);
    setSelectedFinalStatus(null);
  }

  function onSave() {
    saveChanges({
      requestType,
      taskPrefix,
      selectedInitialStatus,
      selectedFinalStatus,
      selectedSuccessStatus,
      selectedFailureStatus,
    });
  }

  function onChange(type) {
    switch (type) {
      case 'prefix':
        return R.pipe(
          R.path(['value']),
          onChangeTaskPrefix,
        );
      case 'initial':
        return R.pipe(
          R.path(['value']),
          setSelectedInitialStatus,
        );
      case 'final':
        return R.pipe(
          R.path(['value']),
          setSelectedFinalStatus,
        );
      case 'success':
        return R.pipe(
          R.path(['value']),
          setSelectedSuccessStatus,
        );
      case 'failure':
        return R.pipe(
          R.path(['value']),
          setSelectedFailureStatus,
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
      requestType
    >
      <Route
        path="/integrations/salesforce/:requestType?"
        render={({match}) => {
          const Component = Components[match.params.requestType];
          if (!Component) {
            return (
              <Redirect to={`/integrations/salesforce/${ACTIONS.DOWNLOAD}`} />
            );
          }
          return (
            <Component
              onChange={onChange}
              statuses={statuses}
              taskPrefix={taskPrefix}
              selectedFinalStatus={selectedFinalStatus}
              selectedInitialStatus={selectedInitialStatus}
              selectedSuccessStatus={selectedSuccessStatus}
              selectedFailureStatus={selectedFailureStatus}
              disabled={saving}
            />
          );
        }}
      />
    </DataRequest>
  );
}

export default withRouter(SalesforceProvider);
