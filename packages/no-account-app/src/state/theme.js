import {useState, useEffect, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import makeTheme from '@datawallet/ui/theme';
import Company from './company';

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
  const {theme: freshTheme} = Company.useContainer();
  const [theme, setTheme] = useState(makeTheme(readLocalTheme()));

  const updateTheme = useCallback(async newTheme => {
    setTheme(makeTheme(newTheme));
    requestAnimationFrame(() => writeLocalTheme(newTheme));
  }, []);

  useEffect(() => {
    async function updateIfNeeded() {
      if (R.not(R.isEmpty(freshTheme))) {
        const localTheme = readLocalTheme();
        if (R.not(R.equals(freshTheme, localTheme))) {
          updateTheme(freshTheme);
        }
      }
    }
    updateIfNeeded();
  }, [freshTheme, updateTheme]);

  return {
    theme,
  };
}

const Theme = createContainer(useSyncedTheme);
export default Theme;
