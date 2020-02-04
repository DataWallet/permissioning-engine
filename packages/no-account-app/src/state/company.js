import {useEffect, useCallback, useState} from 'react';
import {createContainer} from 'unstated-next';
import Intl from '@datawallet/intl/lib/state';
import {
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
} from '@datawallet/constants/urls';
import {isDev} from '@datawallet/constants/environment';
import {companyId} from '../services/data-lookup';

const TEMP_COMPANY_URLS = {
  // TODO: add admin settings to set that up later.
  // https://datawallet.atlassian.net/browse/PE-707
  homePageUrl: 'https://www.americanhomes4rent.com',
  helpUrl: 'https://www.americanhomes4rent.com/contact',
  privacyUrl: 'https://www.americanhomes4rent.com/addenda/privacy',
};

export function useCompany() {
  const {setMessages} = Intl.useContainer();
  const [publicData, setPublicData] = useState(TEMP_COMPANY_URLS);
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
        return {};
      });

    setPublicData({...TEMP_COMPANY_URLS, ...json});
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
        return {};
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
