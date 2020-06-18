import {useEffect, useCallback, useState} from 'react';
import {createContainer} from 'unstated-next';
import {ADMIN_SERVICE_URL} from '@datawallet/constants/urls';
import {isDev} from '@datawallet/constants/environment';
import DEFAULT_PERSONALIZATION from '@datawallet/common/shared/default-company-data';
import secureIframeMessage from '@datawallet/common/browser/load-secure-iframe';
import User from './user';

export function useCompany() {
  const {companyId} = User.useContainer();
  const [publicData, setPublicData] = useState(null);
  const [theme, setTheme] = useState(null);

  const fetchPublicData = useCallback(async () => {
    const json = await secureIframeMessage({
      fetch: [
        `${ADMIN_SERVICE_URL}/unprotected/company/${companyId}/public-data`,
      ],
    }).catch(() => {
      if (isDev) {
        // eslint-disable-next-line no-console
        console.warn(
          `No public data found for company ${companyId}, using defaults…`,
        );
      }
      return {id: companyId, name: '#MISSING_COMPANY_NAME'};
    });

    setPublicData(json);
  }, [companyId]);

  const fetchTheme = useCallback(async () => {
    const json = await secureIframeMessage({
      fetch: [
        `${ADMIN_SERVICE_URL}/unprotected/company/${companyId}/personalization`,
      ],
    }).catch(() => {
      if (isDev) {
        // eslint-disable-next-line no-console
        console.warn(
          `No theme found for company ${companyId}, using defaults…`,
        );
      }
      return DEFAULT_PERSONALIZATION;
    });
    setTheme(json);
  }, [companyId]);

  useEffect(() => {
    fetchPublicData();
    fetchTheme();
  }, [fetchPublicData, fetchTheme]);

  return {
    publicData,
    theme,
  };
}

const Company = createContainer(useCompany);
export default Company;
