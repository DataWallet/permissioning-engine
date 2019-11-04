import {useState, useEffect, useMemo} from 'react';
import {createContainer} from 'unstated-next';
import get from 'lodash/get';
import nanoid from 'nanoid';

import Company from '../company';
import UseCases from '../use-cases';

function hasChanged(apiSettings, synced) {
  const apiSynced = get(apiSettings, 'hubspot.permissions.synced', {});
  const keys = Object.keys({...apiSynced, ...synced});

  return keys.some(key => apiSynced[key] !== synced[key]);
}

export function useHubspot() {
  const {
    apiSettings,
    fetchApiSettings,
    saveApiSettings,
    savingApiSettings,
  } = Company.useContainer();

  const {allUseCases, fetchAllUseCases} = UseCases.useContainer();

  const [synced, setSynced] = useState([]);

  useEffect(() => {
    fetchApiSettings('hubspot');
  }, [fetchApiSettings]);

  useEffect(() => {
    fetchAllUseCases();
  }, [fetchAllUseCases]);

  useEffect(() => {
    const apiSynced = get(apiSettings, 'hubspot.permissions.synced', []);
    setSynced(apiSynced);
  }, [apiSettings]);

  const detailedSynced = useMemo(() => {
    const details = {};

    Object.keys(synced).forEach(id => {
      const [selectedUseCase, hubspotColumn] = synced[id];

      if (!allUseCases[selectedUseCase]) return;

      const useCaseDetail = allUseCases[selectedUseCase];

      details[id] = {
        id,
        hubspotColumn,
        selectedUseCase,
        name: `${useCaseDetail.title}`,
        description: `= ${hubspotColumn} on hubspot`,
      };
    });

    return details;
  }, [synced, allUseCases]);

  const canSave = !savingApiSettings && hasChanged(apiSettings, synced);

  function onSaveSync() {
    saveApiSettings('hubspot', {requestType: 'permissions', synced});
  }

  function onSubmitSync(useCase, hubspotColumn, id = nanoid(6)) {
    setSynced({
      ...synced,
      [id]: [useCase, hubspotColumn],
    });
  }

  function onDeleteSync(id) {
    const newSynced = {...synced};
    delete newSynced[id];
    setSynced(newSynced);
  }

  return {
    synced,
    detailedSynced,
    useCases: allUseCases,
    apiSettings: apiSettings.hubspot,
    saving: savingApiSettings,
    canSave,
    onSaveSync,
    onSubmitSync,
    onDeleteSync,
  };
}

export default createContainer(useHubspot);
