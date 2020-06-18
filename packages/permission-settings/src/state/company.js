import {useEffect, useCallback, useState} from 'react';
import {createContainer} from 'unstated-next';
import {
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
} from '@datawallet/constants/urls';
import {isDev} from '@datawallet/constants/environment';
import DEFAULT_PERSONALIZATION from '@datawallet/common/shared/default-company-data';
import User from './user';

export function useCompany() {
  const {companyId} = User.useContainer();
  const [publicData, setPublicData] = useState({});
  const [theme, setTheme] = useState({});

  const fetchPublicData = useCallback(async () => {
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
  }, [companyId]);

  const fetchTheme = useCallback(async () => {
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
