import {useState, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import makeTheme from '@datawallet/ui/theme';
import Company from './company';

export function useSyncedTheme() {
  const {theme: freshTheme} = Company.useContainer();
  const [theme, setTheme] = useState(makeTheme());

  useEffect(() => {
    if (R.not(R.isEmpty(freshTheme))) {
      setTheme(makeTheme(freshTheme));
    }
  }, [freshTheme]);

  return {
    theme,
  };
}

const Theme = createContainer(useSyncedTheme);
export default Theme;
