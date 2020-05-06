import {useState, useEffect, useCallback, useMemo} from 'react';
import * as R from 'ramda';
import {createContainer} from 'unstated-next';
import nanoid from 'nanoid';
import get from 'lodash/get';
import snakeCase from 'lodash/snakeCase';
import values from 'lodash/values';
import {ACTIONS} from '@datawallet/constants/cosmos';

import Authentication from '../authentication';
import Company from '../company';
import UseCases from '../use-cases';

function hasChanged(apiSettings, synced) {
  const apiSynced = get(apiSettings, 'hubspot.permissions.synced', {});
  return !R.equals(apiSynced, synced);
}

function useSyncedDetails(
  synced,
  apiSynced,
  useCases,
  hubspotProps,
  customProps,
) {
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
        isDraft: !R.equals(R.prop([id], apiSynced), R.prop([id], synced)),
      };
    });

    return details;
  }, [useCases, synced, hubspotProps, customProps, apiSynced]);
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
    removeApiSettings,
  } = Company.useContainer();

  const {fetch} = Authentication.useContainer();
  const {allUseCases, fetchAllUseCases} = UseCases.useContainer();

  const [synced, setSynced] = useState({});
  const [hubspotProps, setHubspotProps] = useState([]);
  const [customProps, setCustomProps] = useState([]);

  const apiSynced = get(apiSettings, 'hubspot.permissions.synced');

  useEffect(() => {
    setSynced(R.mergeRight(apiSynced || {}));
  }, [apiSynced]);

  const fetchHubspotProps = useCallback(async () => {
    const response = await fetch(`/integrations/hubspot/properties`);
    const json = await response.json();

    const properties = json.map(({name, label}) => ({
      label,
      value: name,
    }));

    setHubspotProps(properties);
  }, [fetch]);
  const canSave = !savingApiSettings && hasChanged(apiSettings, synced);

  const onSaveSynced = useCallback(async () => {
    if (Object.keys(synced).length === 0) {
      await removeApiSettings({
        provider: 'hubspot',
        action: ACTIONS.PERMISSIONS,
      });
    } else {
      await saveApiSettings('hubspot', {
        requestType: ACTIONS.PERMISSIONS,
        synced,
        customProps,
      });
    }

    setCustomProps([]);
    setHubspotProps([...customProps, ...hubspotProps]);
  }, [saveApiSettings, removeApiSettings, synced, hubspotProps, customProps]);

  const onSubmitSynced = useCallback((useCase, hubspotProp, id = nanoid(6)) => {
    setSynced(
      R.mergeLeft({
        [id]: [useCase, hubspotProp],
      }),
    );
  }, []);

  const onDeleteSynced = useCallback(id => {
    setSynced(R.omit([id]));
  }, []);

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
    synced: useSyncedDetails(synced, apiSynced, allUseCases, hubspotProps, customProps), // prettier-ignore
    useCases: useUseCaseOptions(allUseCases),
    hubspotProps: useHubspotOptions(hubspotProps, customProps),
    apiSettings: apiSettings.hubspot,
    saving: savingApiSettings,
    canSave,
    onSaveSynced,
    onSubmitSynced,
    onDeleteSynced,
    onCreateProp,
    fetchApiSettings,
    fetchAllUseCases,
    fetchHubspotProps,
  };
}

export default createContainer(useHubspot);
