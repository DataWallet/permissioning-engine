import {useState} from 'react';
// import {useState, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import makeTheme from '@datawallet/ui/theme';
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

// function writeLocalTheme(theme) {
//   localStorage.setItem(KEY, JSON.stringify(theme));
// }

// const debouncedUploadTheme = debounce(
//   (editPersonalization, companyId, newTheme) =>
//     editPersonalization(companyId, newTheme),
//   1000,
// );

export function useSyncedTheme() {
  const [theme] = useState(makeTheme(readLocalTheme()));

  // useEffect(() => {
  //   if (company && R.not(R.isEmpty(companyPersonalization))) {
  //     const localTheme = readLocalTheme();
  //     if (R.not(R.equals(companyPersonalization, localTheme))) {
  //     setTheme(makeTheme(companyPersonalization));
  //     requestAnimationFrame(() => writeLocalTheme(companyPersonalization));
  //     }
  //   }
  // }, []);

  return {
    theme,
  };
}

const Theme = createContainer(useSyncedTheme);
export default Theme;
