import {useEffect, useCallback, useState} from 'react';
import {createContainer} from 'unstated-next';
import Intl from '@datawallet/intl/lib/state';
import {
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
  ADMIN_SERVICE_URL,
} from '@datawallet/constants/urls';
import {isDev} from '@datawallet/constants/environment';
import DEFAULT_PERSONALIZATION from '@datawallet/common/shared/default-company-data';
import {
  companyId as companyIdFromURL,
  customSubDomain,
} from '../services/company-id';

let resolved = false;
let resolveCompanyId;
let rejectCompanyId;
const companyIdPromise = new Promise((resolve, reject) => {
  resolveCompanyId = resolve;
  rejectCompanyId = reject;
});

export function useCompany() {
  const {setMessages} = Intl.useContainer();
  const [publicData, setPublicData] = useState({});
  const [theme, setTheme] = useState({});

  const getCompanyId = useCallback(async () => {
    if (resolved) {
      return companyIdPromise;
    }

    let json;
    if (companyIdFromURL) {
      json = {id: companyIdFromURL};
    } else if (customSubDomain) {
      json = await fetch(
        `${ADMIN_SERVICE_URL}/unprotected/company/${customSubDomain}`,
      ).then(x => x.json());
    } else {
      json = {err: 'Missing companyIdFromURL and customSubDomain'};
    }

    const {id} = json;
    resolved = true;
    if (id) {
      return resolveCompanyId(id);
    }
    return rejectCompanyId(
      new Error(`Invalid UUID ${id}, ${JSON.stringify(json)}`),
    );
  }, []);

  useEffect(() => {
    getCompanyId();
  }, [getCompanyId]);

  const fetchPublicData = useCallback(async () => {
    const companyId = await companyIdPromise;
    const json = await fetch(
      `https://${BRAND_S3_BUCKET}/${WELL_KNOWN_COMPANY_URLS.publicData(
        companyId,
      )}?cb=${Date.now()}`,
      {cache: 'no-cache'},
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
    const companyId = await companyIdPromise;
    const json = await fetch(
      `https://${BRAND_S3_BUCKET}/${WELL_KNOWN_COMPANY_URLS.personalization(
        companyId,
      )}?cb=${Date.now()}`,
      {cache: 'no-cache'},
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
    const companyId = await companyIdPromise;
    const json = await fetch(
      `https://${BRAND_S3_BUCKET}/${WELL_KNOWN_COMPANY_URLS.translations(
        companyId,
        'no-account-app',
      )}?cb=${Date.now()}`,
      {cache: 'no-cache'},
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
    companyIdPromise,
  };
}

const Company = createContainer(useCompany);
export default Company;
