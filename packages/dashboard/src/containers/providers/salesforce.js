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
    saveChanges,
    fetchBoards,
    fetchLists,
    boards,
    lists,
    apiSettings,
    fetchApiSettings,
  } = Salesforce.useContainer();

  const [selectedBoard, setSelectedBoard] = useState(null);
  const prevSelectedBoard = usePrevious(selectedBoard);
  const [selectedInitialList, setSelectedInitialList] = useState(null);
  const [selectedFinalList, setSelectedFinalList] = useState(null);
  const [selectedSuccessList, setSelectedSuccessList] = useState(null);
  const [selectedFailureList, setSelectedFailureList] = useState(null);
  debugger;
  const shouldSaveBoard =
    selectedBoard && selectedBoard !== apiSettings[requestType].selectedBoard;
  const shouldSaveInitialList =
    selectedInitialList &&
    selectedInitialList !== apiSettings[requestType].selectedInitialList;
  const shouldSaveFinalList =
    selectedFinalList &&
    selectedFinalList !== apiSettings[requestType].selectedFinalList;
  const shouldSaveSuccessList =
    selectedSuccessList &&
    selectedSuccessList !== apiSettings[requestType].selectedSuccessList;
  const shouldSaveFailureList =
    selectedFailureList &&
    selectedFailureList !== apiSettings[requestType].selectedFailureList;

  const canSave =
    !saving &&
    (shouldSaveBoard ||
      shouldSaveInitialList ||
      shouldSaveFinalList ||
      shouldSaveSuccessList ||
      shouldSaveFailureList);

  useEffect(() => {
    fetchApiSettings();
  }, [fetchApiSettings]);

  useEffect(() => {
    if (!boards) {
      fetchBoards();
    }
  }, [boards, fetchBoards]);

  useEffect(() => {
    if (selectedBoard && selectedBoard !== prevSelectedBoard) {
      fetchLists(selectedBoard);
    }
  }, [selectedBoard, prevSelectedBoard, fetchLists]);

  useEffect(() => {
    if (!apiSettings || !apiSettings[requestType]) {
      setSelectedBoard(null);
      setSelectedInitialList(null);
      setSelectedFinalList(null);
      setSelectedSuccessList(null);
      setSelectedFailureList(null);
      return;
    }
    setSelectedBoard(apiSettings[requestType].selectedBoard);
    setSelectedInitialList(apiSettings[requestType].selectedInitialList);
    setSelectedFinalList(apiSettings[requestType].selectedFinalList);
    setSelectedSuccessList(apiSettings[requestType].selectedSuccessList);
    setSelectedFailureList(apiSettings[requestType].selectedFailureList);
  }, [apiSettings, requestType]);

  if (!user) {
    return null;
  }

  function onChangeBoard(board) {
    setSelectedBoard(board);
    setSelectedInitialList(null);
    setSelectedFinalList(null);
  }

  function onSave() {
    saveChanges({
      requestType,
      selectedBoard,
      selectedInitialList,
      selectedFinalList,
      selectedSuccessList,
      selectedFailureList,
    });
  }

  function onChange(type) {
    switch (type) {
      case 'board':
        return R.pipe(
          R.path(['value']),
          onChangeBoard,
        );
      case 'initial':
        return R.pipe(
          R.path(['value']),
          setSelectedInitialList,
        );
      case 'final':
        return R.pipe(
          R.path(['value']),
          setSelectedFinalList,
        );
      case 'success':
        return R.pipe(
          R.path(['value']),
          setSelectedSuccessList,
        );
      case 'failure':
        return R.pipe(
          R.path(['value']),
          setSelectedFailureList,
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
              boards={boards}
              lists={lists}
              selectedBoard={selectedBoard}
              selectedFinalList={selectedFinalList}
              selectedInitialList={selectedInitialList}
              selectedSuccessList={selectedSuccessList}
              selectedFailureList={selectedFailureList}
              disabled={saving}
            />
          );
        }}
      />
    </DataRequest>
  );
}

export default withRouter(SalesforceProvider);
