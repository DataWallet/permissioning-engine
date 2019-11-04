import {useState, useEffect, useMemo} from 'react';
import {createContainer} from 'unstated-next';
import nanoid from 'nanoid';
import Company from '../company';
import UseCases from '../use-cases';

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
    const hubspotSettings = apiSettings.hubspot || {};
    const permissions = hubspotSettings.permissions || {};

    setSynced(permissions.synced || []);
  }, [apiSettings]);

  const detailedSynced = useMemo(() => {
    const details = {};

    Object.keys(synced).forEach(id => {
      const [selectedUseCase, hubspotColumn] = synced[id];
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

  async function saveChanges(changes) {
    await saveApiSettings('hubspot', changes);
  }

  function onSave() {
    saveChanges({requestType: 'sync', synced});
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
    onSave,
    onSubmitSync,
    onDeleteSync,
  };
}

export default createContainer(useHubspot);
