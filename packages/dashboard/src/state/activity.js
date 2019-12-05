import {useState, useCallback, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import * as R from 'ramda';
import Authentication from './authentication';

export function useActivity() {
  const {fetch, authenticated} = Authentication.useContainer();
  const [activity, setActivity] = useState([]);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (!authenticated && Object.keys(activity).length) {
      setActivity(null);
    }
  }, [authenticated, activity]);

  const fetchActivity = useCallback(async () => {
    setFetching(true);
    const response = await fetch(`/activity`);
    const result = await response.json();
    if (response.ok) {
      setFetching(false);
      setActivity(result);
      return result;
    }
    setFetching(false);
    throw new Error(result.error);
  }, [fetch]);

  return {
    activity,
    fetchActivity,
  };
}

const Activity = createContainer(useActivity);
export default Activity;
