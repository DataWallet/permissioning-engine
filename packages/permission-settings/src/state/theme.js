import {useState, useEffect, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import makeTheme, {readLocalTheme, writeLocalTheme} from '@datawallet/ui/theme';
import Company from './company';

export function useSyncedTheme() {
  const {theme: freshTheme, publicData} = Company.useContainer();
  const [theme, setTheme] = useState(makeTheme(readLocalTheme(publicData.id)));

  const updateTheme = useCallback(
    async newTheme => {
      setTheme(makeTheme(newTheme));
      requestAnimationFrame(() => writeLocalTheme(publicData.id, newTheme));
    },
    [publicData.id],
  );

  useEffect(() => {
    async function updateIfNeeded() {
      if (R.not(R.isEmpty(freshTheme))) {
        const localTheme = readLocalTheme(publicData.id);
        if (R.not(R.equals(freshTheme, localTheme))) {
          updateTheme(freshTheme);
        }
      }
    }
    updateIfNeeded();
  }, [freshTheme, publicData.id, updateTheme]);

  return {
    theme,
  };
}

const Theme = createContainer(useSyncedTheme);
export default Theme;
