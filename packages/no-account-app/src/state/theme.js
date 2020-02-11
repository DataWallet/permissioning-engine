import {useState, useEffect, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import makeTheme, {readLocalTheme, writeLocalTheme} from '@datawallet/ui/theme';
import {companyId} from '../services/data-lookup';
import Company from './company';

export function useSyncedTheme() {
  const {theme: freshTheme} = Company.useContainer();
  const [theme, setTheme] = useState(makeTheme(readLocalTheme(companyId)));

  const updateTheme = useCallback(async newTheme => {
    setTheme(makeTheme(newTheme));
    requestAnimationFrame(() => writeLocalTheme(companyId, newTheme));
  }, []);

  useEffect(() => {
    async function updateIfNeeded() {
      if (R.not(R.isEmpty(freshTheme))) {
        const localTheme = readLocalTheme(companyId);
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
