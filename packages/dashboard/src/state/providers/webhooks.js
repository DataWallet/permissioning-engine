import {useMemo} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import Company from '../company';

export function useWebhooks() {
  const {
    apiSettings,
    fetchApiSettings,
    saveApiSettings,
    savingApiSettings,
    removeApiSettings,
  } = Company.useContainer();

  async function saveChanges({requestType, url}) {
    await saveApiSettings('webhooks', {
      requestType,
      url,
    });
  }

  return {
    removeApiSettings,
    fetchApiSettings,
    apiSettings: useMemo(
      () => R.mergeRight(apiSettings.default, apiSettings.webhooks),
      [apiSettings.default, apiSettings.webhooks],
    ),
    allApiSettings: apiSettings,
    saving: savingApiSettings,
    saveChanges,
  };
}

const Webhooks = createContainer(useWebhooks);
export default Webhooks;
