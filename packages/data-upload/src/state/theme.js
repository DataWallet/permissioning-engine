import {useState, useEffect, useCallback} from 'react';
// import {useState, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import makeTheme from '@datawallet/ui/theme';
import {
  BRAND_S3_BUCKET,
  WELL_KNOWN_COMPANY_URLS,
} from '@datawallet/constants/urls';
import * as R from 'ramda';
import Request from './request';
// import debounce from 'lodash/debounce';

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

// const debouncedUploadTheme = debounce(
//   (editPersonalization, companyId, newTheme) =>
//     editPersonalization(companyId, newTheme),
//   1000,
// );

export function useSyncedTheme() {
  const {request} = Request.useContainer();
  const [theme, setTheme] = useState(makeTheme(readLocalTheme()));

  const updateTheme = useCallback(async newTheme => {
    setTheme(makeTheme(newTheme));
    requestAnimationFrame(() => writeLocalTheme(newTheme));
  }, []);

  const fetchTheme = useCallback(async () => {
    if (request) {
      // todo use domain and not s3 directly
      const json = await fetch(
        `https://s3.eu-central-1.amazonaws.com/${BRAND_S3_BUCKET}/${WELL_KNOWN_COMPANY_URLS.personalization(
          request.companyId,
        )}`,
      ).then(x => x.json());
      return json;
    }
    return null;
  }, [request]);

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
