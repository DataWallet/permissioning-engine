import React, {useState, useEffect} from 'react';
import Content from '@datawallet/ui/components/dashboard/content';
import {subDays, subHours, subYears} from 'date-fns';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import {BLOCKCHAIN_EXPLORER_URL} from '@datawallet/constants/urls';
import RequestActivity from '@datawallet/ui/screens/admin/home/request-activity';
import IncomingRequests from '@datawallet/ui/screens/admin/home/incoming-requests';
import ResolvedRequests from '@datawallet/ui/screens/admin/home/resolved-requests';
import LatestActivity from '@datawallet/ui/screens/admin/home/latest-activity';
import Activity from '../state/activity';

const FILTERS = [
  {
    label: '1H',
    value: subHours(new Date(), 1).getTime(),
  },
  {
    label: '24H',
    value: subHours(new Date(), 1).getTime(),
  },
  {
    label: '1W',
    value: subDays(new Date(), 7).getTime(),
  },
  {
    label: '1M',
    value: subDays(new Date(), 30).getTime(),
  },
  {
    label: '1Y',
    value: subYears(new Date(), 1).getTime(),
  },
  {
    label: 'ALL',
    value: null,
  },
];
function HomeContainer() {
  const {
    activity,
    fetchActivity,
    averageResolveTime,
    fetching,
    deleteRequests,
    downloadRequests,
    lookupRequests,
    resolvedDeleteRequests,
    resolvedDownloadRequests,
    resolvedLookupRequests,
    fetchAverageResolveTime,
    dueRequestCounts,
    fetchDueRequestCounts,
    fetchIncomingRequestsTimeline,
    fetchResolvedRequestsTimeline,
  } = Activity.useContainer();
  const [filter, setFilter] = useState(FILTERS[3]);

  useEffect(() => {
    fetchActivity({
      page: 0,
      limit: 5,
    });
    fetchAverageResolveTime();
    fetchDueRequestCounts();
    fetchIncomingRequestsTimeline({
      type: 'delete',
      from: filter.value,
    });
    fetchIncomingRequestsTimeline({
      type: 'download',
      from: filter.value,
    });
    fetchIncomingRequestsTimeline({
      type: 'lookup',
      from: filter.value,
    });
    fetchResolvedRequestsTimeline({
      type: 'delete',
      from: filter.value,
    });
    fetchResolvedRequestsTimeline({
      type: 'download',
      from: filter.value,
    });
    fetchResolvedRequestsTimeline({
      type: 'lookup',
      from: filter.value,
    });
  }, [
    fetchActivity,
    fetchAverageResolveTime,
    fetchDueRequestCounts,
    fetchIncomingRequestsTimeline,
    fetchResolvedRequestsTimeline,
    filter,
  ]);
  const formattedDueRequestCounts = dueRequestCounts.map(d => {
    if (d.daysUntilDue > 0) return d;
    let daysUntilDue = null;
    if (d.daysUntilDue <= 0 && d.daysUntilDue >= -1) {
      daysUntilDue = 0;
    } else if (d.daysUntilDue < -1 && d.daysUntilDue >= -2) {
      daysUntilDue = -1;
    } else if (d.daysUntilDue < -2 && d.daysUntilDue >= -5) {
      daysUntilDue = -2;
    } else if (d.daysUntilDue < -5 && d.daysUntilDue >= -10) {
      daysUntilDue = -3;
    } else if (d.daysUntilDue < -10) {
      daysUntilDue = -4;
    }
    return {...d, daysUntilDue};
  });

  const accuDueRequessCounts = formattedDueRequestCounts.reduce((acc, curr) => {
    const latest = acc[acc.length - 1];
    if (latest && curr.daysUntilDue === latest.daysUntilDue) {
      latest.count = Number(latest.count) + Number(curr.count);
    } else {
      acc.push(curr);
    }
    return acc;
  }, []);

  return (
    <Content>
      <RoundedBox
        contentBoxStyle={{width: 'xxlarge'}}
        render={() => (
          <RequestActivity
            formattedData={accuDueRequessCounts}
            rawData={dueRequestCounts}
            averageResolveTime={averageResolveTime}
          />
        )}
      />
      <RoundedBox
        contentBoxStyle={{width: 'xxlarge'}}
        render={() => (
          <IncomingRequests
            deleteRequests={deleteRequests}
            downloadRequests={downloadRequests}
            lookupRequests={lookupRequests}
            onFilterChange={() => setFilter(filter)}
            selectedFilter={filter}
            filters={FILTERS}
          />
        )}
      />
      <RoundedBox
        contentBoxStyle={{width: 'xxlarge'}}
        render={() => (
          <ResolvedRequests
            deleteRequests={resolvedDeleteRequests}
            downloadRequests={resolvedDownloadRequests}
            lookupRequests={resolvedLookupRequests}
            onFilterChange={() => setFilter(filter)}
            selectedFilter={filter}
            filters={FILTERS}
          />
        )}
      />
      <RoundedBox
        contentBoxStyle={{width: 'xxlarge'}}
        render={() => (
          <LatestActivity
            activity={fetching ? [] : activity.data}
            explorerURL={BLOCKCHAIN_EXPLORER_URL}
            loading={fetching}
          />
        )}
      />
    </Content>
  );
}
export default HomeContainer;
