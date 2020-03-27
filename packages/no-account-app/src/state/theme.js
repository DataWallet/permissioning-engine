import {useState, useEffect, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import makeTheme, {readLocalTheme, writeLocalTheme} from '@datawallet/ui/theme';
import Company from './company';

export function useSyncedTheme() {
  const {theme: freshTheme, companyIdPromise} = Company.useContainer();
  const [theme, setTheme] = useState(makeTheme());

  const updateTheme = useCallback(
    async newTheme => {
      const companyId = await companyIdPromise;
      setTheme(makeTheme(newTheme));
      requestAnimationFrame(() => writeLocalTheme(companyId, newTheme));
    },
    [companyIdPromise],
  );

  useEffect(() => {
    async function updateIfNeeded() {
      const companyId = await companyIdPromise;
      if (R.not(R.isEmpty(freshTheme))) {
        const localTheme = readLocalTheme(companyId);
        if (R.not(R.equals(freshTheme, localTheme))) {
          updateTheme(freshTheme);
        }
      }
    }
    updateIfNeeded();
  }, [companyIdPromise, freshTheme, updateTheme]);

  return {
    theme,
  };
}

const Theme = createContainer(useSyncedTheme);
export default Theme;
