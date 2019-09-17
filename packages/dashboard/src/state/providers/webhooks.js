import {useCallback} from 'react';
import {createContainer} from 'unstated-next';
import Company from '../company';

export function useWebhooks() {
  const {
    apiSettings,
    fetchApiSettings,
    saveApiSettings,
    savingApiSettings,
  } = Company.useContainer();

  async function saveChanges({requestType, url}) {
    await saveApiSettings('webhooks', {
      requestType,
      url,
    });
  }

  return {
    fetchApiSettings: useCallback(() => fetchApiSettings('webhooks'), [
      fetchApiSettings,
    ]),
    apiSettings: apiSettings.webhooks || apiSettings.default,
    saving: savingApiSettings,
    saveChanges,
  };
}

const Webhooks = createContainer(useWebhooks);
export default Webhooks;
