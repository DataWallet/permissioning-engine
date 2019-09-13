import {useState, useEffect, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import {ACTIONS} from '@datawallet/constants/cosmos';
import Authentication from '../authentication';

export function useTrello() {
  const {fetch} = Authentication.useContainer();

  const [boards, setBoards] = useState(null);
  const [lists, setLists] = useState(null);
  const [saving, setSaving] = useState(false);
  const [apiSettings, setApiSettings] = useState({
    [ACTIONS.DOWNLOAD]: {},
    [ACTIONS.DELETE]: {},
    [ACTIONS.LOOKUP]: {},
  });

  const fetchApiSavedLists = useCallback(async () => {
    const response = await fetch('/integrations/trello');
    const json = await response.json();
    setApiSettings(state =>
      json.reduce(
        (acc, row) => ({
          ...acc,
          [row.action]: row.settings,
        }),
        state,
      ),
    );
  }, [fetch]);

  useEffect(() => {
    fetchApiSavedLists();
  }, [fetchApiSavedLists]);

  async function saveChanges({
    requestType,
    selectedBoard,
    selectedInitialList,
    selectedFinalList,
    selectedSuccessList,
    selectedFailureList,
  }) {
    try {
      setSaving(true);
      await fetch('/integrations/trello', {
        method: 'PUT',
        body: JSON.stringify({
          requestType,
          selectedBoard,
          selectedInitialList,
          selectedFinalList,
          selectedSuccessList,
          selectedFailureList,
        }),
      });
      await fetchApiSavedLists();
    } finally {
      setSaving(false);
    }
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
    saveChanges,
    fetchBoards,
    fetchLists,
    boards,
    lists,
    apiSettings,
    saving,
  };
}

const Trello = createContainer(useTrello);
export default Trello;
