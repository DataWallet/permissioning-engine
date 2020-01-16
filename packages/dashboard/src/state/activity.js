import {useState, useCallback, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import Authentication from './authentication';

const transform = item => {
  let action;
  if (item.useCaseId) {
    action = `${item.optIn ? 'opted into' : 'opted out of'} use case ${
      item.useCaseId
    }`;
  } else if (item.dataPointGroupIds) {
    action = `requested to ${item.action} ${item.dataPointGroupIds.length} data points`;
  } else {
    action = `requested a lookup of their data`;
  }

  return {
    ...item,
    action,
  };
};

function attachQueryParams(url, params = {}) {
  const validQueryParams = Object.keys(params).filter(key =>
    Boolean(params[key]),
  );
  if (validQueryParams.length === 0) {
    return url;
  }

  const queryParams = validQueryParams
    .map(key => `${key}=${params[key]}`)
    .join('&');
  return `${url}?${queryParams}`;
}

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
        return result.map(transform);
      }
      throw new Error(result.error);
    },
    [fetch],
  );

  const fetchDueRequestCounts = useCallback(async () => {
    const response = await fetch('/activity/due_request_counts');
    const result = await response.json();
    if (response.ok) {
      return result;
    }
    throw new Error(result.error);
  }, [fetch]);

  const fetchAverageResolveTime = useCallback(async () => {
    const response = await fetch('/activity/average_resolve_time');
    const result = await response.json();
    if (response.ok) {
      return result;
    }
    throw new Error(result.error);
  }, [fetch]);

  const fetchIncomingRequestsTimeline = useCallback(
    async ({type, from}) => {
      const response = await fetch(
        attachQueryParams(`/activity/incoming_requests_timeline/${type}`, {
          from,
        }),
      );
      const result = await response.json();
      if (response.ok) {
        return result;
      }
      throw new Error(result.error);
    },
    [fetch],
  );

  const fetchResolvedRequestsTimeline = useCallback(
    async ({type, from}) => {
      const response = await fetch(
        attachQueryParams(`/activity/resolved_requests_timeline/${type}`, {
          from,
        }),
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
    [downloadActivity],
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
    fetchDueRequestCounts,
    fetchAverageResolveTime,
    fetchIncomingRequestsTimeline,
    fetchResolvedRequestsTimeline,
  };
}

const Activity = createContainer(useActivity);
export default Activity;
