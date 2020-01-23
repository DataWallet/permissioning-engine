import {useState, useCallback, useEffect} from 'react';
import {createContainer} from 'unstated-next';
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
  const [deleteRequests, setDeleteRequest] = useState([]);
  const [downloadRequests, setDownloadRequest] = useState([]);
  const [lookupRequests, setLookupRequest] = useState([]);
  const [resolvedDeleteRequests, setResolvedDeleteRequest] = useState([]);
  const [resolvedDownloadRequests, setResolvedDownloadRequest] = useState([]);
  const [resolvedLookupRequests, setResolvedLookupRequest] = useState([]);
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
    async ({type, from}) => {
      const response = await fetch(
        attachQueryParams(`/activity/incoming_requests_timeline/${type}`, {
          from,
        }),
      );
      const result = await response.json();
      if (response.ok) {
        switch (type) {
          case 'download':
            setDownloadRequest(result);
            break;

          case 'delete':
            setDeleteRequest(result);
            break;
          case 'lookup':
            setLookupRequest(result);
            break;
          default:
            break;
        }
      } else {
        throw new Error(result.error);
      }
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
        switch (type) {
          case 'download':
            setResolvedDownloadRequest(result);
            break;

          case 'delete':
            setResolvedDeleteRequest(result);
            break;
          case 'lookup':
            setResolvedLookupRequest(result);
            break;
          default:
            break;
        }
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
    fetching,
    clearActivity,
    fetchDueRequestCounts,
    dueRequestCounts,
    deleteRequests,
    downloadRequests,
    resolvedDeleteRequests,
    resolvedDownloadRequests,
    resolvedLookupRequests,
    lookupRequests,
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
