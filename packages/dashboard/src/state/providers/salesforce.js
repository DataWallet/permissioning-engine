import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import Authentication from '../authentication';
import Company from '../company';

export function useSalesforce() {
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
  }) {
    await saveApiSettings('salesforce', {
      requestType,
      selectedBoard,
      selectedInitialList,
      selectedFinalList,
      selectedSuccessList,
      selectedFailureList,
    });
  }

  async function fetchBoards() {
    const response = await fetch('/integrations/salesforce/boards');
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
        `/integrations/salesforce/boards/${boardId}/lists`,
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
    fetchApiSettings: useCallback(() => fetchApiSettings('salesforce'), [
      fetchApiSettings,
    ]),
    saveChanges,
    fetchBoards,
    fetchLists,
    boards,
    lists,
    apiSettings: R.mergeRight(apiSettings.default, apiSettings.salesforce),
    saving: savingApiSettings,
  };
}

const Salesforce = createContainer(useSalesforce);
export default Salesforce;
