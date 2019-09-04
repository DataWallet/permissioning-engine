import React, {useState, useEffect} from 'react';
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

export default function TrelloProvider() {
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

  const [currentRequestType, setRequestType] = useState(ACTIONS.DOWNLOAD);
  const [selectedBoard, setSelectedBoard] = useState(null);
  const [selectedInitialList, setSelectedInitialList] = useState(null);
  const [selectedFinalList, setSelectedFinalList] = useState(null);
  const [selectedSuccessList, setSelectedSuccessList] = useState(null);
  const [selectedFailureList, setSelectedFailureList] = useState(null);

  const shouldSaveBoard =
    selectedBoard &&
    selectedBoard !== apiLists[currentRequestType].selectedBoard;
  const shouldSaveInitialList =
    selectedInitialList &&
    selectedInitialList !== apiLists[currentRequestType].selectedInitialList;
  const shouldSaveFinalList =
    selectedFinalList &&
    selectedFinalList !== apiLists[currentRequestType].selectedFinalList;
  const shouldSaveSuccessList =
    selectedSuccessList &&
    selectedSuccessList !== apiLists[currentRequestType].selectedSuccessList;
  const shouldSaveFailureList =
    selectedFailureList &&
    selectedFailureList !== apiLists[currentRequestType].selectedFailureList;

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
    if (!apiLists || !apiLists[currentRequestType]) {
      setSelectedBoard(null);
      setSelectedInitialList(null);
      setSelectedFinalList(null);
      setSelectedSuccessList(null);
      setSelectedFailureList(null);
      return;
    }
    setSelectedBoard(apiLists[currentRequestType].selectedBoard);
    if (apiLists[currentRequestType].selectedBoard) {
      fetchLists(apiLists[currentRequestType].selectedBoard);
    }
    setSelectedInitialList(apiLists[currentRequestType].selectedInitialList);
    setSelectedFinalList(apiLists[currentRequestType].selectedFinalList);
    setSelectedSuccessList(apiLists[currentRequestType].selectedSuccessList);
    setSelectedFailureList(apiLists[currentRequestType].selectedFailureList);
  }, [apiLists, currentRequestType]);

  function onChangeBoard(board) {
    setSelectedBoard(board);
    setSelectedInitialList(null);
    setSelectedFinalList(null);
  }

  function onSave() {
    saveChanges({
      requestType: currentRequestType,
      selectedBoard,
      selectedInitialList,
      selectedFinalList,
      selectedSuccessList,
      selectedFailureList,
    });
  }

  function onChange(requestType) {
    return type => {
      setRequestType(requestType);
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
    };
  }

  return (
    <DataRequest
      {...DATA_REQUESTS_INTEGRATIONS.trello}
      onSave={!canSave ? null : onSave}
      DownloadRequests={() => (
        <DownloadRequests
          onChange={onChange(ACTIONS.DOWNLOAD)}
          boards={boards}
          lists={lists}
          selectedBoard={selectedBoard}
          selectedFinalList={selectedFinalList}
          selectedInitialList={selectedInitialList}
          disabled={saving}
        />
      )}
      DeletionRequests={() => (
        <DeletionRequests
          onChange={onChange(ACTIONS.DELETE)}
          boards={boards}
          lists={lists}
          selectedBoard={selectedBoard}
          selectedFinalList={selectedFinalList}
          selectedInitialList={selectedInitialList}
          disabled={saving}
        />
      )}
      LookupRequests={() => (
        <LookupRequests
          onChange={onChange(ACTIONS.LOOKUP)}
          boards={boards}
          lists={lists}
          selectedBoard={selectedBoard}
          selectedInitialList={selectedInitialList}
          selectedSuccessList={selectedSuccessList}
          selectedFailureList={selectedFailureList}
          disabled={saving}
        />
      )}
    />
  );
}
