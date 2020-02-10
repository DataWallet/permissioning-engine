import {useEffect, useCallback, useState} from 'react';
import {createContainer} from 'unstated-next';
import {
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
} from '@datawallet/constants/urls';
import {isDev} from '@datawallet/constants/environment';
import User from './user';

const TEMP_COMPANY_URLS = {
  // TODO: add admin settings to set that up later.
  // https://datawallet.atlassian.net/browse/PE-707
  homePageUrl: 'https://www.americanhomes4rent.com',
  helpUrl: 'https://www.americanhomes4rent.com/contact',
  privacyUrl: 'https://www.americanhomes4rent.com/addenda/privacy',
};

export function useCompany() {
  const {companyId} = User.useContainer();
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
        return {};
      });

    setPublicData({...TEMP_COMPANY_URLS, ...json});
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
