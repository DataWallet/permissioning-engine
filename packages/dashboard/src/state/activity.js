import {useState, useCallback, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import Authentication from './authentication';

export function useActivity() {
  const {fetch, authenticated} = Authentication.useContainer();
  const [activity, setActivity] = useState([]);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (!authenticated && Object.keys(activity).length) {
      setActivity([]);
    }
  }, [authenticated, activity]);

  const downloadActivity = useCallback(
    async (params = {}) => {
      const queryParams = Object.keys(params)
        .map(key => `${key}=${params[key]}`)
        .join('&');
      const response = await fetch(
        `/activity${queryParams ? `?${queryParams}` : ''}`,
      );
      const result = await response.json();
      if (response.ok) {
        return result;
      }
      throw new Error(result.error);
    },
    [fetch],
  );

  const fetchActivity = useCallback(
    async params => {
      setFetching(true);

      try {
        const result = await downloadActivity(params);
        setActivity(prevActivity => prevActivity.concat(result));
      } catch (e) {
        throw new Error(e.message);
      } finally {
        setFetching(false);
      }
    },
    [fetch, downloadActivity],
  );

  const clearActivity = useCallback(() => {
    setActivity([]);
  }, []);

  return {
    activity,
    fetchActivity,
    fetching,
    clearActivity,
    downloadActivity,
  };
}

const Activity = createContainer(useActivity);
export default Activity;
