import {useState, useEffect} from 'react';

/**
 * @param {() => Promise<import('@datawallet/ui/theme').Theme>} themeFetcher
 */
export default function useTheme(themeFetcher) {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    function fetchTheme() {
      return themeFetcher().then(setTheme);
    }

    if (theme) {
      return;
    }
    fetchTheme();
  });
  return theme;
}
