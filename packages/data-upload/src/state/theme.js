import {useState, useEffect, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import makeTheme, {readLocalTheme, writeLocalTheme} from '@datawallet/ui/theme';
import {
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
} from '@datawallet/constants/urls';
import * as R from 'ramda';
import Request from './request';

export function useSyncedTheme() {
  const {request} = Request.useContainer();
  const companyId = request && request.companyId;
  const [theme, setTheme] = useState(makeTheme(readLocalTheme(companyId)));

  const updateTheme = useCallback(
    async newTheme => {
      setTheme(makeTheme(newTheme));
      requestAnimationFrame(() => writeLocalTheme(companyId, newTheme));
    },
    [companyId],
  );

  const fetchTheme = useCallback(async () => {
    if (companyId) {
      const json = await fetch(
        `https://${BRAND_S3_BUCKET}/${WELL_KNOWN_COMPANY_URLS.personalization(
          companyId,
        )}?cb=${Date.now()}`,
        {cache: 'no-cache'},
      ).then(x => x.json());
      return json;
    }
    return null;
  }, [companyId]);

  useEffect(() => {
    async function updateIfNeeded() {
      const newTheme = await fetchTheme();
      if (R.not(R.isEmpty(newTheme))) {
        const localTheme = readLocalTheme(companyId);
        if (R.not(R.equals(newTheme, localTheme))) {
          updateTheme(newTheme);
        }
      }
    }
    updateIfNeeded();
  }, [companyId, fetchTheme, updateTheme]);

  return {
    theme,
  };
}

const Theme = createContainer(useSyncedTheme);
export default Theme;
