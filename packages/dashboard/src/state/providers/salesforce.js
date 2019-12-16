import {useState, useCallback, useMemo} from 'react';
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
    removeApiSettings,
  } = Company.useContainer();

  const [statuses, setStatuses] = useState(null);

  async function saveChanges({
    requestType,
    taskPrefix,
    initialStatus,
    finalStatus,
    successStatus,
    failureStatus,
  }) {
    await saveApiSettings('salesforce', {
      requestType,
      taskPrefix,
      initialStatus,
      finalStatus,
      successStatus,
      failureStatus,
    });
  }

  const fetchStatuses = useCallback(async () => {
    setStatuses(null);
    const response = await fetch(`/integrations/salesforce/statuses`);
    await response.json().then(
      R.pipe(
        R.map(({name}) => ({value: name, label: name})),
        setStatuses,
      ),
    );
  }, [fetch]);

  return {
    removeApiSettings,
    fetchApiSettings,
    saveChanges,
    fetchStatuses,
    statuses,
    apiSettings: useMemo(
      () => R.mergeRight(apiSettings.default, apiSettings.salesforce),
      [apiSettings.default, apiSettings.salesforce],
    ),
    allApiSettings: apiSettings,
    saving: savingApiSettings,
  };
}

export default createContainer(useSalesforce);
