import {useEffect, useCallback, useState} from 'react';
import {createContainer} from 'unstated-next';
import {
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
} from '@datawallet/constants/urls';
import User from './user';

export function useCompany() {
  const {companyId} = User.useContainer();
  const [publicData, setPublicData] = useState({});
  const [theme, setTheme] = useState({});

  const fetchPublicData = useCallback(async () => {
    const json = await fetch(
      `https://${BRAND_S3_BUCKET}/${WELL_KNOWN_COMPANY_URLS.publicData(
        companyId,
      )}`,
    ).then(x => x.json());
    setPublicData(json);
  }, [companyId]);

  const fetchTheme = useCallback(async () => {
    const json = await fetch(
      `https://${BRAND_S3_BUCKET}/${WELL_KNOWN_COMPANY_URLS.personalization(
        companyId,
      )}`,
    ).then(x => x.json());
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
