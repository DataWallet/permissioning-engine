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
} from '@datawallet/ui/components/dashboard/integrations/data-request/providers/trello';
import User from '../../state/user';
import Trello from '../../state/providers/trello';
import {DATA_REQUESTS_INTEGRATIONS} from '../../utils/integrations';

function TrelloProvider({match: {params}}) {
  const {requestType} = params;
  const {user} = User.useContainer();
  const {
    saving,
    saveChanges,
    fetchBoards,
    fetchLists,
    boards,
    lists,
    apiLists,
  } = Trello.useContainer();

  if (!user) {
    return null;
  }

  const [selectedBoard, setSelectedBoard] = useState(null);
  const [selectedInitialList, setSelectedInitialList] = useState(null);
  const [selectedFinalList, setSelectedFinalList] = useState(null);
  const [selectedSuccessList, setSelectedSuccessList] = useState(null);
  const [selectedFailureList, setSelectedFailureList] = useState(null);

  const shouldSaveBoard =
    selectedBoard && selectedBoard !== apiLists[requestType].selectedBoard;
  const shouldSaveInitialList =
    selectedInitialList &&
    selectedInitialList !== apiLists[requestType].selectedInitialList;
  const shouldSaveFinalList =
    selectedFinalList &&
    selectedFinalList !== apiLists[requestType].selectedFinalList;
  const shouldSaveSuccessList =
    selectedSuccessList &&
    selectedSuccessList !== apiLists[requestType].selectedSuccessList;
  const shouldSaveFailureList =
    selectedFailureList &&
    selectedFailureList !== apiLists[requestType].selectedFailureList;

  const canSave =
    !saving &&
    (shouldSaveBoard ||
      shouldSaveInitialList ||
      shouldSaveFinalList ||
      shouldSaveSuccessList ||
      shouldSaveFailureList);

  useEffect(() => {
    if (!boards) {
      fetchBoards();
    } else if (selectedBoard) {
      fetchLists(selectedBoard);
    }
  }, [selectedBoard]);

  useEffect(() => {
    if (!apiLists || !apiLists[requestType]) {
      setSelectedBoard(null);
      setSelectedInitialList(null);
      setSelectedFinalList(null);
      setSelectedSuccessList(null);
      setSelectedFailureList(null);
      return;
    }
    setSelectedBoard(apiLists[requestType].selectedBoard);
    if (apiLists[requestType].selectedBoard) {
      fetchLists(apiLists[requestType].selectedBoard);
    }
    setSelectedInitialList(apiLists[requestType].selectedInitialList);
    setSelectedFinalList(apiLists[requestType].selectedFinalList);
    setSelectedSuccessList(apiLists[requestType].selectedSuccessList);
    setSelectedFailureList(apiLists[requestType].selectedFailureList);
  }, [apiLists, requestType]);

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
      {...DATA_REQUESTS_INTEGRATIONS.trello}
      onSave={!canSave ? null : onSave}
      requestType
    >
      <Route
        path="/integrations/trello/:requestType?"
        render={({match}) => {
          const Component = Components[match.params.requestType];
          if (!Component) {
            return <Redirect to={`/integrations/trello/${ACTIONS.DOWNLOAD}`} />;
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

export default withRouter(TrelloProvider);
