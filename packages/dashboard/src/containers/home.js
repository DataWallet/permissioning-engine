import React, {useState, useEffect} from 'react';
import Content from '@datawallet/ui/components/dashboard/content';
import subDays from 'date-fns/subDays';
import subHours from 'date-fns/subHours';
import subWeeks from 'date-fns/subWeeks';
import subYears from 'date-fns/subYears';
import subMonths from 'date-fns/subMonths';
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
    precision: 'HH:mm',
  },
  {
    label: '24H',
    value: subDays(new Date(), 1).getTime(),
    precision: 'HH:mm',
  },
  {
    label: '1W',
    value: subWeeks(new Date(), 1).getTime(),
    precision: 'MMM dd',
  },
  {
    label: '1M',
    value: subMonths(new Date(), 1).getTime(),
    precision: 'MMM dd',
  },
  {
    label: '1Y',
    value: subYears(new Date(), 1).getTime(),
    precision: 'MMM dd',
  },
  {
    label: 'ALL',
    value: null,
    precision: 'MMM dd',
  },
];
function HomeContainer() {
  const {
    activity,
    fetchActivity,
    averageResolveTime,
    fetching,
    incomingRequests,
    resolvedRequests,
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
  }, [fetchActivity]);

  useEffect(() => {
    fetchAverageResolveTime();
    fetchDueRequestCounts();
  }, [fetchAverageResolveTime, fetchDueRequestCounts]);

  useEffect(() => {
    fetchIncomingRequestsTimeline({
      from: filter.value,
    });
    fetchResolvedRequestsTimeline({
      from: filter.value,
    });
  }, [fetchIncomingRequestsTimeline, fetchResolvedRequestsTimeline, filter]);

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

  const accuDueRequestsCounts = formattedDueRequestCounts.reduce(
    (acc, curr) => {
      const latest = acc[acc.length - 1];
      if (latest && curr.daysUntilDue === latest.daysUntilDue) {
        latest.count = Number(latest.count) + Number(curr.count);
      } else {
        acc.push(curr);
      }
      return acc;
    },
    [],
  );

  return (
    <Content>
      <RoundedBox
        contentBoxStyle={{width: 'xxlarge'}}
        render={() => (
          <RequestActivity
            formattedData={accuDueRequestsCounts}
            rawData={dueRequestCounts}
            averageResolveTime={averageResolveTime}
          />
        )}
      />
      <RoundedBox
        contentBoxStyle={{width: 'xxlarge'}}
        render={() => (
          <IncomingRequests
            deleteRequests={incomingRequests.delete}
            downloadRequests={incomingRequests.download}
            lookupRequests={incomingRequests.lookup}
            doNotSellRequests={incomingRequests.doNotSell}
            onFilterChange={f => setFilter(f)}
            selectedFilter={filter}
            filters={FILTERS}
          />
        )}
      />
      <RoundedBox
        contentBoxStyle={{width: 'xxlarge'}}
        render={() => (
          <ResolvedRequests
            deleteRequests={resolvedRequests.delete}
            downloadRequests={resolvedRequests.download}
            lookupRequests={resolvedRequests.lookup}
            doNotSellRequests={resolvedRequests.doNotSell}
            onFilterChange={f => setFilter(f)}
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
