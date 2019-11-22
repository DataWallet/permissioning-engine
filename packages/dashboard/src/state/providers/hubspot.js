import {useState, useEffect, useCallback, useMemo} from 'react';
import {createContainer} from 'unstated-next';
import nanoid from 'nanoid';
import get from 'lodash/get';
import snakeCase from 'lodash/snakeCase';
import values from 'lodash/values';
import {ACTIONS} from '@datawallet/constants/cosmos';

import Authentication from '../authentication';
import Company from '../company';
import UseCases from '../use-cases';
import Notifications from '../notifications';

function hasChanged(apiSettings, synced) {
  const apiSynced = get(apiSettings, 'hubspot.permissions.synced', {});
  const keys = Object.keys({...apiSynced, ...synced});

  return keys.some(key => apiSynced[key] !== synced[key]);
}

function useSyncedDetails(synced, useCases, hubspotProps, customProps) {
  return useMemo(() => {
    if (!useCases) return {};

    const details = {};

    Object.keys(synced).forEach(id => {
      const [useCase, hubspotProp] = synced[id];

      const useCaseDetail = useCases[useCase];

      const columnDetail =
        hubspotProps.find(c => c.value === hubspotProp) ||
        customProps.find(c => c.value === hubspotProp);

      if (!useCaseDetail || !columnDetail) return;

      details[id] = {
        id,
        hubspotProp,
        useCase,
        name: `${useCaseDetail.title}`,
        description: `= ${columnDetail.label} on hubspot`,
      };
    });

    return details;
  }, [synced, useCases, hubspotProps, customProps]);
}

function useHubspotOptions(hubspotProps, customProps) {
  return useMemo(() => [...customProps, ...hubspotProps], [
    customProps,
    hubspotProps,
  ]);
}

function useUseCaseOptions(useCases) {
  return useMemo(() => {
    if (!useCases) return [];

    return values(useCases).map(useCase => ({
      value: useCase.id,
      label: useCase.title,
    }));
  }, [useCases]);
}

export function useHubspot() {
  const {
    apiSettings,
    fetchApiSettings,
    saveApiSettings,
    savingApiSettings,
  } = Company.useContainer();

  const {fetch, authenticated} = Authentication.useContainer();
  const {notify} = Notifications.useContainer();
  const {allUseCases, fetchAllUseCases} = UseCases.useContainer();

  const [synced, setSynced] = useState({});
  const [hubspotProps, setHubspotProps] = useState([]);
  const [customProps, setCustomProps] = useState([]);

  useEffect(() => {
    if (!authenticated) {
      return;
    }
    fetchApiSettings('hubspot');
  }, [authenticated, fetchApiSettings]);

  useEffect(() => {
    if (!authenticated) {
      return;
    }
    fetchAllUseCases();
  }, [authenticated, fetchAllUseCases]);

  useEffect(() => {
    setSynced(get(apiSettings, 'hubspot.permissions.synced', {}));
  }, [apiSettings]);

  useEffect(() => {
    if (!authenticated) {
      return;
    }
    async function fetchHubspotProps() {
      const response = await fetch(`/integrations/hubspot/properties`);
      const json = await response.json();

      const properties = json.map(({name, label}) => ({
        label,
        value: name,
      }));

      setHubspotProps(properties);
    }

    fetchHubspotProps();
  }, [authenticated, fetch]);

  const canSave = !savingApiSettings && hasChanged(apiSettings, synced);

  const onSaveSynced = useCallback(async () => {
    await saveApiSettings('hubspot', {
      requestType: ACTIONS.PERMISSIONS,
      synced,
      customProps,
    });

    setCustomProps([]);
    setHubspotProps([...customProps, ...hubspotProps]);

    notify({
      message: 'Hubspot settings were successfully saved',
      type: 'SUCCESS',
    });
  }, [saveApiSettings, synced, notify, hubspotProps, customProps]);

  const onSubmitSynced = useCallback(
    (useCase, hubspotProp, id = nanoid(6)) => {
      setSynced({
        ...synced,
        [id]: [useCase, hubspotProp],
      });
    },
    [synced],
  );

  const onDeleteSynced = useCallback(
    id => {
      const newSynced = {...synced};
      delete newSynced[id];
      setSynced(newSynced);
    },
    [synced],
  );

  const onCreateProp = useCallback(
    label => {
      const column = {
        label,
        value: snakeCase(`dw_${label}`),
      };

      setCustomProps([...customProps, column]);

      return column;
    },
    [customProps],
  );

  return {
    synced: useSyncedDetails(synced, allUseCases, hubspotProps, customProps), // prettier-ignore
    useCases: useUseCaseOptions(allUseCases),
    hubspotProps: useHubspotOptions(hubspotProps, customProps),
    apiSettings: apiSettings.hubspot,
    saving: savingApiSettings,
    canSave,
    onSaveSynced,
    onSubmitSynced,
    onDeleteSynced,
    onCreateProp,
  };
}

export default createContainer(useHubspot);
