import {useState, useEffect, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import makeTheme from '@datawallet/ui/theme';
import {ADMIN_SERVICE_URL} from '@datawallet/constants/urls';
import * as R from 'ramda';
import secureIframeMessage from '@datawallet/common/browser/load-secure-iframe';
import Request from './request';

export function useSyncedTheme() {
  const {request} = Request.useContainer();
  const companyId = request && request.companyId;
  const [theme, setTheme] = useState(null);

  const fetchTheme = useCallback(async () => {
    if (companyId) {
      const json = await secureIframeMessage({
        fetch: [
          `${ADMIN_SERVICE_URL}/unprotected/company/${companyId}/personalization`,
        ],
      });
      return json;
    }
    return null;
  }, [companyId]);

  useEffect(() => {
    async function updateIfNeeded() {
      const freshTheme = await fetchTheme();
      if (R.not(R.isEmpty(freshTheme))) {
        setTheme(makeTheme(freshTheme));
      }
    }
    updateIfNeeded();
  }, [companyId, fetchTheme]);

  return {
    theme,
  };
}

const Theme = createContainer(useSyncedTheme);
export default Theme;
