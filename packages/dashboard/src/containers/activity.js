import React, {useState, useEffect, useCallback} from 'react';
import {useLocation} from 'react-router-dom';
import {subDays} from 'date-fns';
import {Box} from 'grommet';
import {Search, Refresh} from 'grommet-icons';
import {BLOCKCHAIN_EXPLORER_URL} from '@datawallet/constants/urls';
import Content from '@datawallet/ui/components/dashboard/content';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import FormField from '@datawallet/ui/components/form-field';
import Button from '@datawallet/ui/components/button';
import FormattedText from '@datawallet/ui/components/formatted-text';
import ActivityTable from '@datawallet/ui/components/dashboard/activity/activity-table';
import {isUUID} from 'validator';
import Activity from '../state/activity';
import createActivityDownload from '../utils/activity';

const DEFAULT_SEARCH_PARAMS = {
  userId: '',
  sort: 'createdAt',
  desc: true,
  page: 0,
  limit: 100,
};

function ActivityContainer() {
  const {
    activity,
    fetchActivity,
    clearActivity,
    downloadActivity,
    fetching,
    fetchAverageResolveTime,
    fetchDueRequestCounts,
    fetchIncomingRequestsTimeline,
    fetchResolvedRequestsTimeline,
  } = Activity.useContainer();
  const location = useLocation();
  const [searchParams, setSearchParams] = useState(DEFAULT_SEARCH_PARAMS);
  const [userId, setUserId] = useState('');

  async function test() {
    const averageResolveTime = await fetchAverageResolveTime();
    const dueRequestCounts = await fetchDueRequestCounts();
    const incomingRequestsTimeline = await fetchIncomingRequestsTimeline({
      type: 'delete',
      from: subDays(new Date(), 30).getTime(),
    });
    const resolvedRequestsTimeline = await fetchResolvedRequestsTimeline({
      type: 'delete',
    });
    console.log('averageResolveTime', averageResolveTime);
    console.log('dueRequestCounts', dueRequestCounts);
    console.log('incomingRequestsTimeline', incomingRequestsTimeline);
    console.log('resolvedRequestsTimeline', resolvedRequestsTimeline);
  }
  test();

  useEffect(() => {
    fetchActivity(searchParams);
  }, [fetchActivity, searchParams]);

  // clear activity when navigating out
  useEffect(() => {
    return () => {
      clearActivity();
    };
  }, [clearActivity, location]);

  const onInputChange = useCallback(evt => setUserId(evt.target.value), []);

  const onResetClick = useCallback(() => {
    clearActivity();
    setSearchParams({...DEFAULT_SEARCH_PARAMS});
  }, [clearActivity]);
  const onClick = useCallback(() => {
    clearActivity();
    setSearchParams({
      ...DEFAULT_SEARCH_PARAMS,
      userId,
    });
  }, [userId, clearActivity]);

  const onHeaderClick = useCallback(
    type => () => {
      clearActivity();
      setSearchParams(params => ({
        ...params,
        page: 0,
        sort: type,
        desc: params.sort === type ? !params.desc : true,
      }));
    },
    [clearActivity],
  );

  const onMore = useCallback(() => {
    setSearchParams(params => ({
      ...params,
      page: params.page + 1,
    }));
  }, []);

  const hasInputError = userId && !isUUID(userId);

  return (
    <Content>
      <RoundedBox
        containerBoxStyle={{fill: 'vertical'}}
        containerBorder={{fill: 'vertical'}}
        contentBoxStyle={{
          fill: 'vertical',
        }}
        headerRender={() => (
          <Box
            direction="row"
            justify="between"
            align="center"
            gap="large"
            pad={{horizontal: 'medium'}}
          >
            <Box>
              <Button
                disabled={fetching}
                onClick={onResetClick}
                reverseIcon
                plain
                label={<Refresh size="medium" color="primary" />}
              />
            </Box>
            <Box direction="row" align="stretch">
              <Box flex={{shrink: 0}}>
                <FormField
                  placeholder="User ID"
                  value={userId}
                  name="User ID"
                  onChange={onInputChange}
                  width="30em"
                  error={
                    userId && !isUUID(userId) ? 'Not a valid User ID' : null
                  }
                  inputProps={{
                    style: {
                      borderTopRightRadius: 'initial',
                      borderBottomRightRadius: 'initial',
                    },
                  }}
                />
              </Box>
              <Button
                disabled={!userId || hasInputError || fetching}
                onClick={onClick}
                reverseIcon
                primary
                label={<Search size="medium" color="light-1" />}
                style={{
                  height: '62px',
                  borderTopLeftRadius: 'initial',
                  borderBottomLeftRadius: 'initial',
                }}
              />
            </Box>
          </Box>
        )}
        render={() => (
          <Box>
            <ActivityTable
              onHeaderClick={onHeaderClick}
              sort={searchParams.sort}
              desc={searchParams.desc}
              activity={activity}
              onMore={onMore}
              step={DEFAULT_SEARCH_PARAMS.limit - 1}
              explorerURL={BLOCKCHAIN_EXPLORER_URL}
            />
            <Box
              direction="row"
              justify="end"
              pad={{vertical: 'medium', right: 'medium'}}
            >
              <Button
                onClick={async () => {
                  const allActivity = await downloadActivity({
                    userId,
                  });
                  createActivityDownload(allActivity);
                }}
                primary
                label={
                  <FormattedText
                    id="download-report"
                    defaultMessage="Download"
                    color="light-1"
                  />
                }
              />
            </Box>
          </Box>
        )}
      />
    </Content>
  );
}

export default ActivityContainer;
