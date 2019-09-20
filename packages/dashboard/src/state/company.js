import {useState, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import {ACTIONS} from '@datawallet/constants/cosmos';
import Authentication from './authentication';
import User from './user';

const DEFAULT_SETTINGS = {
  [ACTIONS.DOWNLOAD]: {},
  [ACTIONS.DELETE]: {},
  [ACTIONS.LOOKUP]: {},
};
export function useCompany() {
  const {fetch} = Authentication.useContainer();
  const {user} = User.useContainer();
  const [company, setCompany] = useState(null);
  const [fetching, setFetching] = useState(false);
  const [savingApiSettings, setSavingApiSettings] = useState(false);
  const [apiSettings, setApiSettings] = useState({
    default: DEFAULT_SETTINGS,
  });

  const fetchApiSettings = useCallback(
    async provider => {
      const response = await fetch(`/integrations/${provider}`);
      const json = await await response.json();
      setApiSettings(oldSettings =>
        json.reduce(
          (acc, {action, settings}) =>
            R.assocPath([provider, action], settings || {}, acc),
          oldSettings,
        ),
      );
    },
    [fetch],
  );

  const saveApiSettings = useCallback(
    async (provider, payload) => {
      try {
        setSavingApiSettings(true);
        await fetch(`/integrations/${provider}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
        await fetchApiSettings('trello');
      } finally {
        setSavingApiSettings(false);
      }
    },
    [fetch, fetchApiSettings],
  );

  const fetchCompany = useCallback(async () => {
    if (!user || fetching || company) {
      return;
    }
    setFetching(true);

    try {
      const response = await fetch(`companies/${user.companyId}`);
      if (response.ok) {
        setCompany(await response.json());
      } else {
        const errResponse = await response.json();
        throw new Error(errResponse.error);
      }
    } finally {
      setFetching(false);
    }
  }, [fetch, fetching, user, company]);

  const editPersonalization = useCallback(
    async ({id, personalizations}) => {
      setFetching(true);
      try {
        const response = await fetch(`/companies/${id}/personalization`, {
          method: 'PUT',
          body: JSON.stringify(
            R.mergeDeepRight(company.personalizations, personalizations),
          ),
        });
        const result = await response.json();
        if (response.ok) {
          setCompany(result);
        } else {
          throw new Error(result);
        }
      } finally {
        setFetching(false);
      }
    },
    [fetch, company],
  );

  return {
    company,
    fetching,
    fetchCompany,
    apiSettings,
    fetchApiSettings,
    saveApiSettings,
    savingApiSettings,
    editPersonalization,
  };
}

const Company = createContainer(useCompany);
export default Company;
