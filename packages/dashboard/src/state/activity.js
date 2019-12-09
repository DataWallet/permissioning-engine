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

  const fetchActivity = useCallback(
    async (params = {}) => {
      setFetching(true);

      const queryParams = Object.keys(params)
        .map(key => `${key}=${params[key]}`)
        .join('&');
      const response = await fetch(
        `/activity${queryParams ? `?${queryParams}` : ''}`,
      );
      const result = await response.json();
      if (response.ok) {
        setFetching(false);

        setActivity(prevActivity => {
          const newActivity = [...prevActivity, ...result];
          return newActivity;
        });
        return result;
      }
      setFetching(false);
      throw new Error(result.error);
    },
    [fetch],
  );

  const clearActivity = () => {
    setActivity([]);
  };

  return {
    activity,
    fetchActivity,
    fetching,
    clearActivity,
  };
}

const Activity = createContainer(useActivity);
export default Activity;
