import {useEffect, useCallback, useState} from 'react';
import {createContainer} from 'unstated-next';
import Intl from '@datawallet/intl/lib/state';
import {
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
} from '@datawallet/constants/urls';
import {isDev} from '@datawallet/constants/environment';
import DEFAULT_PERSONALIZATION from '@datawallet/common/shared/default-company-data';
import {companyId} from '../services/data-lookup';

export function useCompany() {
  const {setMessages} = Intl.useContainer();
  const [publicData, setPublicData] = useState({});
  const [theme, setTheme] = useState({});

  const fetchPublicData = useCallback(async () => {
    const json = await fetch(
      `https://${BRAND_S3_BUCKET}/${WELL_KNOWN_COMPANY_URLS.publicData(
        companyId,
      )}`,
    )
      .then(x => x.json())
      .catch(() => {
        if (isDev) {
          // eslint-disable-next-line no-console
          console.warn(
            `No public data found for company ${companyId}, using defaults…`,
          );
        }
        return {id: companyId, name: '#MISSING_COMPANY_NAME'};
      });

    setPublicData(json);
  }, []);

  const fetchTheme = useCallback(async () => {
    const json = await fetch(
      `https://${BRAND_S3_BUCKET}/${WELL_KNOWN_COMPANY_URLS.personalization(
        companyId,
      )}`,
    )
      .then(x => x.json())
      .catch(() => {
        if (isDev) {
          // eslint-disable-next-line no-console
          console.warn(
            `No theme found for company ${companyId}, using defaults…`,
          );
        }
        return DEFAULT_PERSONALIZATION;
      });
    setTheme(json);
  }, []);

  const fetchTranslations = useCallback(async () => {
    const json = await fetch(
      `https://${BRAND_S3_BUCKET}/${WELL_KNOWN_COMPANY_URLS.translations(
        companyId,
        'no-account-app',
      )}`,
    )
      .then(x => x.json())
      .catch(() => {
        if (isDev) {
          // eslint-disable-next-line no-console
          console.warn(
            `No translation found for company ${companyId}, using defaults…`,
          );
        }
        return {};
      });

    setMessages(json);
  }, [setMessages]);

  useEffect(() => {
    fetchPublicData();
    fetchTheme();
    fetchTranslations();
  }, [fetchPublicData, fetchTheme, fetchTranslations]);

  return {
    publicData,
    theme,
  };
}

const Company = createContainer(useCompany);
export default Company;
