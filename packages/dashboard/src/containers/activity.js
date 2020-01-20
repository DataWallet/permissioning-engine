import React, {useState, useEffect} from 'react';
import {Box} from 'grommet';
import * as R from 'ramda';
import {BLOCKCHAIN_EXPLORER_URL} from '@datawallet/constants/urls';
import Content from '@datawallet/ui/components/dashboard/content';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import Button from '@datawallet/ui/components/button';
import FormattedText from '@datawallet/ui/components/formatted-text';
import ActivityTable from '@datawallet/ui/components/dashboard/activity/activity-table';
import ActivityTableControls from '@datawallet/ui/components/dashboard/activity/activity-table-controls';
import ActivityFilters from '@datawallet/ui/components/dashboard/activity/activity-filters';
import Activity from '../state/activity';
import createActivityDownload from '../utils/activity';

const PER_PAGE = 50;

function toggle(list, item) {
  if (list.includes(item)) {
    return list.filter(x => x !== item);
  }
  return list.concat([item]);
}

const DEFAULT_STATE = {
  dueIn: null,
  types: ActivityFilters.defaultProps.types,
  statuses: ActivityFilters.defaultProps.statuses,
  startDate: null,
  endDate: null,
};

function ActivityContainer() {
  const {
    activity,
    fetchActivity,
    downloadActivity,
    fetching,
  } = Activity.useContainer();
  const [userId, setUserId] = useState(''); // eslint-disable-line
  const [filters, setFilters] = useState(DEFAULT_STATE);
  const [page, setPage] = useState(0);

  useEffect(() => {
    if (
      (filters.startDate && !filters.endDate) ||
      (!filters.startDate && filters.endDate)
    ) {
      return;
    }

    fetchActivity({
      page,
      userId,
      limit: PER_PAGE,
      ...R.filter(Boolean, filters),
    });
  }, [fetchActivity, filters, page, userId]);

  function onFilterChange(key, value) {
    switch (key) {
      case 'dueIn': {
        setFilters(f => ({
          ...f,
          dueIn: value === 'any' ? null : value,
        }));
        setPage(0);
        break;
      }

      case 'types': {
        setFilters(f => ({
          ...f,
          types: toggle(f.types, value),
        }));
        setPage(0);
        break;
      }

      case 'statuses': {
        setFilters(f => ({
          ...f,
          statuses: toggle(f.statuses, value),
        }));
        setPage(0);
        break;
      }

      case 'updatedAt': {
        setFilters(f => ({
          ...f,
          ...value,
        }));
        setPage(0);
        break;
      }

      case 'reset': {
        setFilters(DEFAULT_STATE);
        setPage(0);
        break;
      }

      case 'refresh': {
        if (page !== 0) {
          setPage(0);
          break;
        }
        fetchActivity({
          page,
          userId,
          limit: PER_PAGE,
          ...R.filter(Boolean, filters),
        });
        break;
      }

      default: {
        break;
      }
    }
  }

  return (
    <Content>
      <RoundedBox
        containerBoxStyle={{
          fill: 'horizontal',
          height: `calc(100% - 64px)`,
        }}
        containerBorder={{fill: true}}
        contentBoxStyle={{fill: true, overflow: 'hidden'}}
        headerRender={() => (
          <Box gap="medium" pad={{horizontal: 'medium'}}>
            <Box direction="row" justify="between" align="center">
              <FormattedText
                id="activity.title"
                defaultMessage="Requests"
                size="xxlarge"
              />
              <Button
                onClick={async () => {
                  const allActivity = await downloadActivity({
                    userId,
                    ...R.filter(Boolean, filters),
                  });
                  createActivityDownload(allActivity);
                }}
                primary
                label={
                  <FormattedText
                    id="download-report"
                    defaultMessage="Export"
                    color="light-1"
                  />
                }
              />
            </Box>
            <Box>
              <ActivityFilters
                onChange={onFilterChange}
                dueIn={filters.dueIn}
                types={filters.types}
                statuses={filters.statuses}
                startDate={filters.startDate}
                endDate={filters.endDate}
                pristine={R.equals(filters, DEFAULT_STATE)}
                resultLength={fetching ? null : activity.data.length}
                resultsPerPage={PER_PAGE}
              />
            </Box>
          </Box>
        )}
        render={() => (
          <ActivityTable
            activity={fetching ? [] : activity.data}
            explorerURL={BLOCKCHAIN_EXPLORER_URL}
            loading={fetching}
          />
        )}
      />
      <Box alignSelf="center">
        <ActivityTableControls
          page={page}
          maxPages={Math.ceil(activity.total / PER_PAGE)}
          onNext={() => setPage(p => p + 1)}
          onSelect={p => setPage(p)}
          loading={fetching}
        />
      </Box>
    </Content>
  );
}

export default ActivityContainer;
