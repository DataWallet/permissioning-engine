import {useState, useCallback, useMemo} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import Authentication from '../authentication';
import Company from '../company';

export function useTrello() {
  const {fetch} = Authentication.useContainer();
  const {
    apiSettings,
    fetchApiSettings,
    saveApiSettings,
    savingApiSettings,
  } = Company.useContainer();

  const [boards, setBoards] = useState(null);
  const [lists, setLists] = useState(null);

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

  async function fetchBoards() {
    const response = await fetch('/integrations/trello/boards');
    await response.json().then(
      R.pipe(
        R.map(({id, name}) => ({value: id, label: name})),
        setBoards,
      ),
    );
  }

  const fetchLists = useCallback(
    async boardId => {
      setLists(null);
      const response = await fetch(
        `/integrations/trello/boards/${boardId}/lists`,
      );
      await response.json().then(
        R.pipe(
          R.map(({id, name}) => ({value: id, label: name})),
          setLists,
        ),
      );
    },
    [fetch],
  );

  return {
    fetchApiSettings: useCallback(() => fetchApiSettings('trello'), [
      fetchApiSettings,
    ]),
    saveChanges,
    fetchBoards,
    fetchLists,
    boards,
    lists,
    apiSettings: useMemo(
      () => R.mergeRight(apiSettings.default, apiSettings.trello),
      [apiSettings.default, apiSettings.trello],
    ),
    saving: savingApiSettings,
  };
}

const Trello = createContainer(useTrello);
export default Trello;
