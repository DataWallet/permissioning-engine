import {useState, useEffect, useCallback, useMemo} from 'react';
import {createContainer} from 'unstated-next';
import get from 'lodash/get';
import snakeCase from 'lodash/snakeCase';
import nanoid from 'nanoid';

import Authentication from '../authentication';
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

  const {fetch} = Authentication.useContainer();
  const {allUseCases, fetchAllUseCases} = UseCases.useContainer();

  const [synced, setSynced] = useState([]);
  const [hubspotColumns, setHubspotColumns] = useState([]);
  const [customColumns, setCustomColumns] = useState([]);

  useEffect(() => {
    fetchApiSettings('hubspot');
  }, [fetchApiSettings]);

  useEffect(() => {
    fetchAllUseCases();
  }, [fetchAllUseCases]);

  useEffect(() => {
    setSynced(get(apiSettings, 'hubspot.permissions.synced', []));
  }, [apiSettings]);

  useEffect(() => {
    async function setPropsFromAPI() {
      const response = await fetch(`/integrations/hubspot/properties`);
      const properties = await response.json();

      setHubspotColumns(
        properties.map(({name, label}) => ({
          label,
          value: name,
        })),
      );
    }

    setPropsFromAPI();
  }, [fetch]);

  const canSave = !savingApiSettings && hasChanged(apiSettings, synced);

  const detailedSynced = useMemo(() => {
    const details = {};

    Object.keys(synced).forEach(id => {
      const [useCase, hubspotColumn] = synced[id];

      const useCaseDetail = allUseCases[useCase];
      const columnDetail =
        hubspotColumns.find(c => c.value === hubspotColumn) ||
        customColumns.find(c => c.value === hubspotColumn);

      if (!useCaseDetail || !columnDetail) return;

      details[id] = {
        id,
        hubspotColumn,
        useCase,
        name: `${useCaseDetail.title}`,
        description: `= ${columnDetail.label} on hubspot`,
      };
    });

    return details;
  }, [synced, allUseCases, hubspotColumns, customColumns]);

  const onSaveSync = useCallback(() => {
    saveApiSettings('hubspot', {requestType: 'permissions', synced});
  }, [saveApiSettings, synced]);

  const onSubmitSync = useCallback(
    (useCase, hubspotColumn, id = nanoid(6)) => {
      setSynced({
        ...synced,
        [id]: [useCase, hubspotColumn],
      });
    },
    [synced],
  );

  const onDeleteSync = useCallback(
    id => {
      const newSynced = {...synced};
      delete newSynced[id];
      setSynced(newSynced);
    },
    [synced],
  );

  const onCreateColumn = useCallback(
    label => {
      const column = {
        label,
        value: snakeCase(label),
      };

      setCustomColumns([...customColumns, column]);

      return column;
    },
    [customColumns],
  );

  return {
    synced,
    detailedSynced,
    hubspotColumns,
    customColumns,
    useCases: allUseCases,
    apiSettings: apiSettings.hubspot,
    saving: savingApiSettings,
    canSave,
    onSaveSync,
    onSubmitSync,
    onDeleteSync,
    onCreateColumn,
  };
}

export default createContainer(useHubspot);
