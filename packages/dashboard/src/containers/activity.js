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

function ActivityContainer() {
  const {activity, fetchActivity} = Activity.useContainer();

  useEffect(() => {
    fetchActivity();
  }, [fetchActivity]);

  console.log('>', activity);
  return (
    <Content>
      <RoundedBox
        render={() => (
          <Box
            pad={{horizontal: 'large'}}
            border={{color: 'light-2', side: 'top'}}
          >
            <Table>
              <TableHeader>
                <TableRow>
                  <TableCell>User ID</TableCell>
                  <TableCell>Date Created</TableCell>
                  <TableCell>Action</TableCell>
                </TableRow>
              </TableHeader>
              <TableBody>
                <InfiniteScroll
                  items={activity}
                  onMore={() => console.log('onMore', arguments)}
                  step={5}
                >
                  {a => (
                    <TableRow>
                      <TableCell>{a.userId}</TableCell>
                      <TableCell>{a.createdAt}</TableCell>
                      <TableCell>{JSON.stringify(a)}</TableCell>
                    </TableRow>
                  )}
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
