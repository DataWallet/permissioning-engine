import {useState, useEffect, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import makeTheme from '@datawallet/ui/theme';
import {
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
} from '@datawallet/constants/urls';
import {companyId} from '../services/data-lookup';

const KEY = 'D.A.S.H.B.O.A.R.D/theme';
function readLocalTheme() {
  try {
    const theme = JSON.parse(localStorage.getItem(KEY));
    return theme;
  } catch (e) {
    return null;
  }
}

function writeLocalTheme(theme) {
  localStorage.setItem(KEY, JSON.stringify(theme));
}

export function useSyncedTheme() {
  const [theme, setTheme] = useState(makeTheme(readLocalTheme()));

  const updateTheme = useCallback(async newTheme => {
    setTheme(makeTheme(newTheme));
    requestAnimationFrame(() => writeLocalTheme(newTheme));
  }, []);

  const fetchTheme = useCallback(async () => {
    const json = await fetch(
      `https://${BRAND_S3_BUCKET}/${WELL_KNOWN_COMPANY_URLS.personalization(
        companyId,
      )}`,
    ).then(x => x.json());
    return json;
  }, []);

  useEffect(() => {
    async function updateIfNeeded() {
      const newTheme = await fetchTheme();
      if (R.not(R.isEmpty(newTheme))) {
        const localTheme = readLocalTheme();
        if (R.not(R.equals(newTheme, localTheme))) {
          updateTheme(newTheme);
        }
      }
    }
    updateIfNeeded();
  }, [fetchTheme, updateTheme]);

  return {
    theme,
  };
}

const Theme = createContainer(useSyncedTheme);
export default Theme;
