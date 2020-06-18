import React, {useState, useEffect} from 'react';
import {Route, Redirect} from 'react-router';
import {Box} from 'grommet';
import {withRouter} from 'react-router-dom';
import {ACTIONS} from '@datawallet/constants/cosmos';
import * as R from 'ramda';
import AsyncButton from '@datawallet/ui/components/async-button';
import FormattedText from '@datawallet/ui/components/formatted-text';
import DataRequest from '@datawallet/ui/components/dashboard/integrations/data-request';
import {
  DeletionRequests,
  LookupRequests,
  DownloadRequests,
  DoNotSellRequests,
  RectifyRequests,
} from '@datawallet/ui/components/dashboard/integrations/data-request/providers/trello';
import {ONBOARDING_TRELLO_CREATE_BOARDS_STEP} from '@datawallet/ui/components/dashboard/onboarding';
import usePrevious from '@datawallet/ui/hooks/use-previous';
import User from '../../state/user';
import Trello from '../../state/providers/trello';
import OnboardingState, {ONBOARDING_NEXT} from '../../state/onboarding';
import {DATA_REQUESTS_INTEGRATIONS} from '../../utils/integrations';

function TrelloProvider({match: {params}, onSave, onRemove}) {
  const {requestType, integrationType} = params;
  const {user} = User.useContainer();
  const {
    saving,
    saveChanges,
    fetchBoards,
    fetchLists,
    boards,
    lists,
    apiSettings,
    allApiSettings,
    fetchApiSettings,
    removeApiSettings,
    createBoardFromTemplate,
    fetching,
  } = Trello.useContainer();
  const {
    nextStep,
    prevStep,
    tourOpen,
    action: tourAction,
  } = OnboardingState.useContainer();

  const [selectedBoard, setSelectedBoard] = useState(null);
  const prevSelectedBoard = usePrevious(selectedBoard);
  const [selectedInitialList, setSelectedInitialList] = useState(null);
  const [selectedFinalList, setSelectedFinalList] = useState(null);
  const [selectedSuccessList, setSelectedSuccessList] = useState(null);
  const [selectedFailureList, setSelectedFailureList] = useState(null);
  const [selectedErrorList, setSelectedErrorList] = useState(null);

  const shouldSaveBoard =
    selectedBoard &&
    selectedBoard !== R.path([requestType, 'selectedBoard'], apiSettings);
  const shouldSaveInitialList =
    selectedInitialList &&
    selectedInitialList !==
      R.path([requestType, 'selectedInitialList'], apiSettings);
  const shouldSaveFinalList =
    selectedFinalList &&
    selectedFinalList !==
      R.path([requestType, 'selectedFinalList'], apiSettings);
  const shouldSaveSuccessList =
    selectedSuccessList &&
    selectedSuccessList !==
      R.path([requestType, 'selectedSuccessList'], apiSettings);
  const shouldSaveFailureList =
    selectedFailureList &&
    selectedFailureList !==
      R.path([requestType, 'selectedFailureList'], apiSettings);
  const shouldSaveErrorList =
    selectedErrorList &&
    selectedErrorList !==
      R.path([requestType, 'selectedErrorList'], apiSettings);

  const canSave =
    !saving &&
    (shouldSaveBoard ||
      shouldSaveInitialList ||
      shouldSaveFinalList ||
      shouldSaveSuccessList ||
      shouldSaveFailureList ||
      shouldSaveErrorList);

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
  }, [fetchLists, selectedBoard, prevSelectedBoard]);

  useEffect(() => {
    if (!apiSettings || !apiSettings[requestType]) {
      setSelectedBoard(null);
      setSelectedInitialList(null);
      setSelectedFinalList(null);
      setSelectedSuccessList(null);
      setSelectedFailureList(null);
      setSelectedErrorList(null);
      return;
    }
    setSelectedBoard(apiSettings[requestType].selectedBoard);
    setSelectedInitialList(apiSettings[requestType].selectedInitialList);
    setSelectedFinalList(apiSettings[requestType].selectedFinalList);
    setSelectedSuccessList(apiSettings[requestType].selectedSuccessList);
    setSelectedFailureList(apiSettings[requestType].selectedFailureList);
    setSelectedErrorList(apiSettings[requestType].selectedErrorList);
  }, [apiSettings, requestType]);

  if (!user) {
    return null;
  }

  function onChangeBoard(board) {
    setSelectedBoard(board);
    setSelectedInitialList(null);
    setSelectedFinalList(null);
  }

  function onSaveIntegration() {
    saveChanges({
      requestType,
      selectedBoard,
      selectedInitialList,
      selectedFinalList,
      selectedSuccessList,
      selectedFailureList,
      selectedErrorList,
    }).then(onSave);
  }

  function onChange(type) {
    switch (type) {
      case 'board':
        return R.pipe(R.path(['value']), onChangeBoard);
      case 'initial':
        return R.pipe(R.path(['value']), setSelectedInitialList);
      case 'final':
        return R.pipe(R.path(['value']), setSelectedFinalList);
      case 'success':
        return R.pipe(R.path(['value']), setSelectedSuccessList);
      case 'failure':
        return R.pipe(R.path(['value']), setSelectedFailureList);
      case 'error':
        return R.pipe(R.path(['value']), setSelectedErrorList);
      default:
        throw Error(`no action defined for type ${type}`);
    }
  }

  const trelloConfiguration = {
    requests: {
      Container: DataRequest,
      config: DATA_REQUESTS_INTEGRATIONS.trello,
      tabs: {
        [ACTIONS.DOWNLOAD]: DownloadRequests,
        [ACTIONS.DELETE]: DeletionRequests,
        [ACTIONS.LOOKUP]: LookupRequests,
        [ACTIONS.DO_NOT_SELL]: DoNotSellRequests,
        [ACTIONS.RECTIFY]: RectifyRequests,
      },
    },
  };

  const {Container, config, tabs} = trelloConfiguration[integrationType];
  if (boards && boards.length > 0 && tourOpen) {
    if (tourAction === ONBOARDING_NEXT) {
      nextStep();
    } else {
      prevStep();
    }
  }
  return (
    <>
      {boards && boards.length === 0 && (
        <Container
          {...config}
          onSave={!canSave ? null : onSaveIntegration}
          requestType={requestType}
          apiSettings={allApiSettings}
          onRemoveIntegration={({provider, action}) =>
            removeApiSettings({provider, action}).then(onRemove)
          }
        >
          <Box pad={{vertical: 'large', horizontal: 'large'}} align="center">
            <AsyncButton
              className={ONBOARDING_TRELLO_CREATE_BOARDS_STEP.className}
              width="medium"
              pending={fetching}
              label={
                <FormattedText
                  id="quick-start.create-boards"
                  defaultMessage={fetching ? 'Creating' : 'Create my boards'}
                  color="white"
                />
              }
              onClick={async () => {
                await createBoardFromTemplate();
                if (tourOpen) {
                  nextStep();
                }
              }}
              primary
            />
          </Box>
        </Container>
      )}
      {boards && boards.length > 0 && (
        <Container
          {...config}
          onSave={!canSave ? null : onSaveIntegration}
          requestType={requestType}
          apiSettings={allApiSettings}
          onRemoveIntegration={({provider, action}) =>
            removeApiSettings({provider, action}).then(onRemove)
          }
        >
          <Route
            path={`/settings/integrations/${integrationType}/trello/:requestType?`}
            render={({match}) => {
              const Tab = tabs[match.params.requestType];

              if (!Tab) {
                return (
                  <Redirect
                    to={`/settings/integrations/${integrationType}/trello/${
                      Object.keys(tabs)[0]
                    }`}
                  />
                );
              }
              return (
                <Tab
                  onChange={onChange}
                  boards={boards}
                  lists={lists}
                  selectedBoard={selectedBoard}
                  selectedFinalList={selectedFinalList}
                  selectedInitialList={selectedInitialList}
                  selectedSuccessList={selectedSuccessList}
                  selectedFailureList={selectedFailureList}
                  selectedErrorList={selectedErrorList}
                  disabled={saving}
                />
              );
            }}
          />
        </Container>
      )}
    </>
  );
}

export default withRouter(TrelloProvider);
