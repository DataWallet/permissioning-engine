import {useState, useCallback, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import {ACTIONS} from '@datawallet/constants/cosmos';
import Authentication from './authentication';
import createActivityDownload from '../utils/activity';

const transform = item => {
  let action;
  if (item.useCaseId) {
    action = `${item.optIn ? 'opt in' : 'opt out'}`;
  } else {
    action = item.action
      .charAt(0)
      .toUpperCase()
      .concat(item.action.substr(1));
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

const DEFAULT = {total: 0, data: []};
export function useActivity() {
  const {fetch, authenticated} = Authentication.useContainer();
  const [activity, setActivity] = useState(DEFAULT);
  const [fetching, setFetching] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [dueRequestCounts, setDueRequstCounts] = useState([]);
  const [incomingRequests, setIncomingRequests] = useState({
    delete: [],
    download: [],
    lookup: [],
    doNotSell: [],
  });
  const [resolvedRequests, setResolvedRequests] = useState({
    delete: [],
    download: [],
    lookup: [],
    doNotSell: [],
  });
  const [averageResolveTime, setAverageResolveTime] = useState(null);

  useEffect(() => {
    if (!authenticated && Object.keys(activity).length) {
      setActivity(DEFAULT);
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
        const {data, total} = result;
        return {
          data: data.map(transform),
          total,
        };
      }
      throw new Error(result.error);
    },
    [fetch],
  );

  const fetchDueRequestCounts = useCallback(async () => {
    const response = await fetch('/activity/due_request_counts');
    const result = await response.json();
    if (response.ok) {
      setDueRequstCounts(result);
    }
  }, [fetch]);

  const fetchAverageResolveTime = useCallback(async () => {
    const response = await fetch('/activity/average_resolve_time');
    const result = await response.json();
    if (response.ok) {
      setAverageResolveTime(result);
    } else {
      throw new Error(result.error);
    }
  }, [fetch]);

  const fetchIncomingRequestsTimeline = useCallback(
    async ({from}) => {
      const response = await fetch(
        attachQueryParams(`/activity/incoming_requests_timeline`, {
          from,
        }),
      );
      const result = await response.json();
      if (response.ok) {
        setIncomingRequests({
          delete: result.filter(d => d.type === ACTIONS.DELETE),
          download: result.filter(d => d.type === ACTIONS.DOWNLOAD),
          lookup: result.filter(d => d.type === ACTIONS.LOOKUP),
          doNotSell: result.filter(d => d.type === ACTIONS.DO_NOT_SELL),
        });
      } else {
        throw new Error(result.error);
      }
    },
    [fetch],
  );

  const fetchResolvedRequestsTimeline = useCallback(
    async ({from}) => {
      const response = await fetch(
        attachQueryParams(`/activity/resolved_requests_timeline`, {
          from,
        }),
      );
      const result = await response.json();
      if (response.ok) {
        setResolvedRequests({
          delete: result.filter(d => d.type === ACTIONS.DELETE),
          download: result.filter(d => d.type === ACTIONS.DOWNLOAD),
          lookup: result.filter(d => d.type === ACTIONS.LOOKUP),
          doNotSell: result.filter(d => d.type === ACTIONS.DO_NOT_SELL),
        });
      } else {
        throw new Error(result.error);
      }
    },
    [fetch],
  );

  const fetchActivity = useCallback(
    async params => {
      setFetching(true);

      try {
        const {total, data} = await downloadActivity(params);
        setActivity({total, data});
      } catch (e) {
        throw new Error(e.message);
      } finally {
        setFetching(false);
      }
    },
    [downloadActivity],
  );

  const fetchLatestActivity = useCallback(async () => {
    setFetching(true);
    try {
      const result = await fetch(`/activity/latest`).then(x => x.json());
      setActivity({total: result.length, data: result.map(transform)});
    } catch (e) {
      throw new Error(e.message);
    } finally {
      setFetching(false);
    }
  }, [fetch]);

  const clearActivity = useCallback(() => {
    setActivity(DEFAULT);
  }, []);

  const exportActivity = useCallback(
    async (params = {}) => {
      setExporting(true);

      const limit = 500;
      let total;
      let page = 0;
      const allActivity = [];
      try {
        while (typeof total !== 'number' || allActivity.length < total) {
          // eslint-disable-next-line no-await-in-loop
          const {total: _total, data} = await downloadActivity({
            ...params,
            page,
            limit,
          });
          total = _total;
          allActivity.push(...data);
          page += 1;
        }

        createActivityDownload(allActivity);
      } catch (e) {
        throw new Error(e.message);
      } finally {
        setExporting(false);
      }
    },
    [downloadActivity],
  );

  return {
    activity,
    fetchActivity,
    fetchLatestActivity,
    fetching,
    clearActivity,
    fetchDueRequestCounts,
    dueRequestCounts,
    incomingRequests,
    resolvedRequests,
    fetchAverageResolveTime,
    fetchIncomingRequestsTimeline,
    fetchResolvedRequestsTimeline,
    exportActivity,
    exporting,
    averageResolveTime,
  };
}

const Activity = createContainer(useActivity);
export default Activity;
