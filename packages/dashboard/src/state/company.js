import {useState, useCallback, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import {ACTIONS} from '@datawallet/constants/cosmos';
import Authentication from './authentication';

const DEFAULT_SETTINGS = {
  [ACTIONS.DOWNLOAD]: {},
  [ACTIONS.DELETE]: {},
  [ACTIONS.LOOKUP]: {},
  [ACTIONS.DO_NOT_SELL]: {},
  permissions: {},
};
export function useCompany() {
  const {fetch, authenticated} = Authentication.useContainer();
  const [company, setCompany] = useState(null);
  const [fetching, setFetching] = useState(false);
  const [savingApiSettings, setSavingApiSettings] = useState(false);
  const [apiSettings, setApiSettings] = useState({
    default: DEFAULT_SETTINGS,
  });

  useEffect(() => {
    if (!authenticated && company) {
      setCompany(null);
      setApiSettings({
        default: DEFAULT_SETTINGS,
      });
    }
  }, [authenticated, company]);

  const addPaymentMethod = useCallback(
    async paymentMethod => {
      await fetch('/companies/payment-methods', {
        method: 'POST',
        body: JSON.stringify(paymentMethod),
      });

      // TODO handle errors
    },
    [fetch],
  );

  const fetchApiSettings = useCallback(
    async (provider = null) => {
      const response = await fetch(
        `/integrations${provider ? `/${provider}` : ''}`,
      );
      const json = await await response.json();
      setApiSettings(oldSettings =>
        json.reduce(
          (acc, {action, settings, serviceName, createdAt, updatedAt}) =>
            R.assocPath(
              [serviceName, action],
              {
                ...(settings || {}),
                createdAt,
                updatedAt,
              },
              acc,
            ),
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
        await fetchApiSettings(provider);
      } finally {
        setSavingApiSettings(false);
      }
    },
    [fetch, fetchApiSettings],
  );

  const fetchCompany = useCallback(async () => {
    if (!authenticated) {
      return;
    }
    setFetching(true);

    try {
      const response = await fetch(`companies`);
      if (response.ok) {
        const newCompany = await response.json();
        setCompany(oldCompany => {
          if (!R.equals(oldCompany, newCompany) && !R.isNil(newCompany)) {
            return newCompany;
          }
          return oldCompany;
        });
      } else {
        const errResponse = await response.json();
        throw new Error(errResponse.error);
      }
    } finally {
      setFetching(false);
    }
  }, [fetch, authenticated]);

  const editPersonalization = useCallback(
    async ({personalizations}) => {
      setFetching(true);
      try {
        const response = await fetch(`/companies/personalization`, {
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

  const editSettings = useCallback(
    async ({settings}) => {
      setFetching(true);
      try {
        const response = await fetch(`/companies/settings`, {
          method: 'PUT',
          body: JSON.stringify(R.mergeDeepRight(company.settings, settings)),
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
    [company, fetch],
  );

  const editCustomSubdomain = useCallback(
    async ({customSubdomain}) => {
      setFetching(true);
      try {
        const response = await fetch(`/companies/custom-subdomain`, {
          method: 'PUT',
          body: JSON.stringify({customSubdomain}),
        });
        const result = await response.json();
        if (response.ok) {
          setCompany(companyState => ({
            ...companyState,
            customSubdomain,
          }));
        } else {
          const {error} = result;
          throw new Error(error);
        }
      } finally {
        setFetching(false);
      }
    },
    [fetch],
  );

  const removeApiSettings = useCallback(
    async ({provider, action}) => {
      try {
        setSavingApiSettings(true);
        await fetch(`/integrations/${provider}/${action}`, {
          method: 'DELETE',
        });
        setApiSettings(R.dissocPath([provider, action]));
      } finally {
        setSavingApiSettings(false);
      }
    },
    [fetch],
  );

  return {
    company,
    fetching,
    fetchCompany,
    apiSettings,
    fetchApiSettings,
    saveApiSettings,
    removeApiSettings,
    savingApiSettings,
    editPersonalization,
    editSettings,
    editCustomSubdomain,
    addPaymentMethod,
  };
}

const Company = createContainer(useCompany);
export default Company;
