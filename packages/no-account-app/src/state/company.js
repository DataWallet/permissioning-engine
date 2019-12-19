import {useEffect, useCallback, useState} from 'react';
import {createContainer} from 'unstated-next';
import {
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
} from '@datawallet/constants/urls';
import {companyId} from '../services/data-lookup';

const TEMP_COMPANY_URLS = {
  // TODO: add admin settings to set that up later.
  homePageUrl: 'https://www.americanhomes4rent.com',
  supportPageUrl: 'https://www.americanhomes4rent.com/contact',
};
export function useCompany() {
  const [publicData, setPublicData] = useState(TEMP_COMPANY_URLS);
  const [theme, setTheme] = useState({});

  const fetchPublicData = useCallback(async () => {
    const json = await fetch(
      `https://${BRAND_S3_BUCKET}/${WELL_KNOWN_COMPANY_URLS.publicData(
        companyId,
      )}`,
    ).then(x => x.json());

    setPublicData({...TEMP_COMPANY_URLS, ...json});
  }, []);

  const fetchTheme = useCallback(async () => {
    const json = await fetch(
      `https://${BRAND_S3_BUCKET}/${WELL_KNOWN_COMPANY_URLS.personalization(
        companyId,
      )}`,
    ).then(x => x.json());
    setTheme(json);
  }, []);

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
