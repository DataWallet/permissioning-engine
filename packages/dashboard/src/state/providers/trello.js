import {useState, useCallback, useMemo} from 'react';
import {useHistory} from 'react-router';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import Authentication from '../authentication';
import Company from '../company';

export function useTrello() {
  const {push} = useHistory();
  const {fetch} = Authentication.useContainer();
  const {
    apiSettings,
    fetchApiSettings,
    saveApiSettings,
    savingApiSettings,
    removeApiSettings,
  } = Company.useContainer();

  const [boards, setBoards] = useState(null);
  const [lists, setLists] = useState(null);
  const [fetching, setFetching] = useState(false);

  async function saveChanges({
    requestType,
    selectedBoard,
    selectedInitialList,
    selectedFinalList,
    selectedSuccessList,
    selectedFailureList,
    selectedErrorList,
  }) {
    await saveApiSettings('trello', {
      requestType,
      selectedBoard,
      selectedInitialList,
      selectedFinalList,
      selectedSuccessList,
      selectedFailureList,
      selectedErrorList,
    });
  }

  const fetchBoards = useCallback(async () => {
    try {
      const response = await fetch('/integrations/trello/boards');
      if (!response.ok) {
        throw new Error(await response.text());
      }
      await response.json().then(
        R.pipe(
          R.map(({id, name}) => ({value: id, label: name})),
          setBoards,
        ),
      );
    } catch (err) {
      push('/integrations');
    }
  }, [fetch, push]);

  const fetchLists = useCallback(
    async boardId => {
      try {
        setLists(null);
        const response = await fetch(
          `/integrations/trello/boards/${boardId}/lists`,
        );
        if (!response.ok) {
          throw new Error(await response.text());
        }
        await response.json().then(
          R.pipe(
            R.map(({id, name}) => ({value: id, label: name})),
            setLists,
          ),
        );
      } catch (err) {
        push('/integrations');
      }
    },
    [fetch, push],
  );

  const createBoardFromTemplate = useCallback(async () => {
    setFetching(true);
    try {
      const response = await fetch(`/integrations/trello/boards/`, {
        method: 'POST',
      });
      if (!response.ok) {
        throw new Error(await response.text());
      }
      await response.json().then(
        R.pipe(
          R.map(({id, name}) => ({value: id, label: name})),
          setBoards,
        ),
      );
      setFetching(false);
    } catch (err) {
      push('/integrations');
    }
  }, [fetch, push]);

  return {
    removeApiSettings,
    fetchApiSettings,
    saveChanges,
    fetchBoards,
    fetchLists,
    boards,
    lists,
    createBoardFromTemplate,
    apiSettings: useMemo(
      () => R.mergeRight(apiSettings.default, apiSettings.trello),
      [apiSettings.default, apiSettings.trello],
    ),
    allApiSettings: apiSettings,
    saving: savingApiSettings,
    fetching,
  };
}

const Trello = createContainer(useTrello);
export default Trello;
