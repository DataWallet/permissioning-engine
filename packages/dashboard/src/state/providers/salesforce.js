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

  const [statuses, setStatuses] = useState(null);

  async function saveChanges({
    requestType,
    taskPrefix,
    selectedInitialStatus,
    selectedFinalStatus,
    selectedSuccessStatus,
    selectedFailureStatus,
  }) {
    await saveApiSettings('salesforce', {
      requestType,
      taskPrefix,
      selectedInitialStatus,
      selectedFinalStatus,
      selectedSuccessStatus,
      selectedFailureStatus,
    });
  }

  const fetchStatuses = useCallback(async () => {
    setStatuses(null);
    const response = await fetch(`/integrations/salesforce/statuses`);
    await response.json().then(
      R.pipe(
        R.map(({id, name}) => ({value: id, label: name})),
        setStatuses,
      ),
    );
  }, [fetch]);

  return {
    fetchApiSettings: useCallback(() => fetchApiSettings('salesforce'), [
      fetchApiSettings,
    ]),
    saveChanges,
    fetchStatuses,
    statuses,
    apiSettings: R.mergeRight(apiSettings.default, apiSettings.salesforce),
    saving: savingApiSettings,
  };
}

export default createContainer(useSalesforce);
