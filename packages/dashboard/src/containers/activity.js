import React, {useState, useEffect} from 'react';
import {withRouter} from 'react-router';
import {
  Box,
  Grid,
  Text,
  Table,
  TableHeader,
  TableRow,
  TableCell,
  TableBody,
  InfiniteScroll,
} from 'grommet';
import Brand from '@datawallet/ui/screens/admin/brand';
import * as R from 'ramda';
import Activity from '../state/activity';
import Content from '@datawallet/ui/components/dashboard/content';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import TextArea from '@datawallet/ui/components/text-area';
import FormField from '@datawallet/ui/components/form-field';
import Button from '@datawallet/ui/components/button';
import FormattedText from '@datawallet/ui/components/formatted-text';

function ActivityContainer() {
  const {activity, fetchActivity} = Activity.useContainer();

  useEffect(() => {
    fetchActivity();
  }, [fetchActivity]);

  const [searchParameters, setSearchParameters] = useState({
    userId: '',
    sort: {},
  });
  const onInputChange = evt => {
    setSearchParameters({
      ...searchParameters,
      userId: evt.target.value,
    });
  };
  const onClick = evt => {
    fetchActivity(searchParameters);
  };

  return (
    <Content>
      <RoundedBox
        render={() => (
          <Box
            pad={{horizontal: 'large'}}
            border={{color: 'light-2', side: 'top'}}
          >
            <Box direction="row" justify="between">
              <FormField
                placeholder="User ID"
                value={searchParameters.userId}
                name="User ID"
                onChange={onInputChange}
              />
              <Button
                disabled={!searchParameters.userId}
                onClick={onClick}
                primary
                label={
                  <FormattedText
                    id="activity-search"
                    defaultMessage={'Search'}
                    color="light-1"
                  />
                }
              />
            </Box>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableCell>User ID</TableCell>
                  <TableCell>Date Created</TableCell>
                  <TableCell>Action</TableCell>
                  <TableCell>Updated At</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                <InfiniteScroll
                  items={activity}
                  onMore={() => console.log('onMore', arguments)}
                  step={5}
                >
                  {a => {
                    let action;
                    if (
                      a.metadata.action === 'download' ||
                      a.metadata.action === 'delete'
                    ) {
                      action = `${a.metadata.action} ${a.metadata.dataPointGroupIds.length} data points`;
                    } else if (a.metadata.optIn !== undefined) {
                      action = `${
                        a.metadata.optIn ? 'opted in to' : 'opted out of'
                      } use case ${a.metadata.useCaseId}`;
                    }

                    return (
                      <TableRow>
                        <TableCell>{a.userId}</TableCell>
                        <TableCell>{a.createdAt}</TableCell>
                        <TableCell>{action}</TableCell>
                        <TableCell>{a.updatedAt}</TableCell>
                        <TableCell>{a.status || 'Pending'}</TableCell>
                      </TableRow>
                    );
                  }}
                </InfiniteScroll>
              </TableBody>
            </Table>
          </Box>
        )}
      ></RoundedBox>
    </Content>
  );

  return <Content></Content>;
}

export default ActivityContainer;
