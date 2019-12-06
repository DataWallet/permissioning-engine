import React, {useState, useEffect} from 'react';
import {
  Box,
  Table,
  TableHeader,
  TableRow,
  TableCell,
  TableBody,
  InfiniteScroll,
} from 'grommet';
import {Ascend, Descend} from 'grommet-icons';
import Content from '@datawallet/ui/components/dashboard/content';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import FormField from '@datawallet/ui/components/form-field';
import Button from '@datawallet/ui/components/button';
import FormattedText from '@datawallet/ui/components/formatted-text';
import Activity from '../state/activity';

function SortableHeader({name, sort, desc, displayName, onClick}) {
  const direction = desc ? Descend : Ascend;
  const Icon = sort === name ? direction : () => null;

  return (
    <TableCell>
      <Button
        plain
        onClick={onClick(name)}
        label={displayName}
        icon={<Icon size="small" />}
        reverseIcon
      />
    </TableCell>
  );
}

function ActivityContainer() {
  const {activity, fetchActivity, fetching} = Activity.useContainer();
  const [searchParams, setsearchParams] = useState({
    userId: '',
    sort: 'createdAt',
    desc: true,
  });

  useEffect(() => {
    fetchActivity({
      sort: searchParams.sort,
      desc: searchParams.desc,
    });
  }, [fetchActivity, searchParams.sort, searchParams.desc]);

  const onInputChange = evt => {
    setsearchParams(params => ({
      ...params,
      userId: evt.target.value,
    }));
  };
  const onClick = () => {
    fetchActivity(searchParams);
  };

  const onHeaderClick = type => () => {
    setsearchParams(params => ({
      ...params,
      sort: type,
      desc: params.sort === type ? !params.desc : true,
    }));
  };

  return (
    <Content>
      <RoundedBox
        containerBoxStyle={{fill: 'vertical'}}
        containerBorder={{fill: 'vertical'}}
        contentBoxStyle={{fill: 'vertical', width: 'xxlarge'}}
        render={() => (
          <Box pad={{horizontal: 'large'}}>
            <Box direction="row" justify="between">
              <FormField
                placeholder="User ID"
                value={searchParams.userId}
                name="User ID"
                onChange={onInputChange}
              />
              <Button
                disabled={!searchParams.userId}
                onClick={onClick}
                primary
                label={
                  <FormattedText
                    id="activity-search"
                    defaultMessage="Search"
                    color="light-1"
                  />
                }
              />
            </Box>
            <Table>
              <TableHeader>
                <TableRow>
                  <SortableHeader
                    name="userId"
                    displayName="User ID"
                    onClick={onHeaderClick}
                    {...searchParams}
                  />
                  <SortableHeader
                    name="createdAt"
                    displayName="Date Created"
                    onClick={onHeaderClick}
                    {...searchParams}
                  />
                  <SortableHeader
                    name="action"
                    displayName="Action"
                    onClick={onHeaderClick}
                    {...searchParams}
                  />
                  <SortableHeader
                    name="updatedAt"
                    displayName="Updated At"
                    onClick={onHeaderClick}
                    {...searchParams}
                  />
                  <SortableHeader
                    name="status"
                    displayName="status"
                    onClick={onHeaderClick}
                    {...searchParams}
                  />
                </TableRow>
              </TableHeader>
              <TableBody>
                <InfiniteScroll items={activity} onMore={() => {}} step={5}>
                  {a => {
                    if (fetching) {
                      return <div />;
                    }

                    let action;
                    if (a.useCaseId && a.optIn !== undefined) {
                      action = `${
                        a.optIn ? 'opted into' : 'opted out of'
                      } use case ${a.useCaseId}`;
                    } else if (a.dataPointGroupIds) {
                      action = `requested to ${a.action} ${a.dataPointGroupIds.length} data points`;
                    } else if (a.lookupData) {
                      action = `requested a lookup of their data`;
                    }

                    return (
                      <TableRow>
                        <TableCell>{a.userId}</TableCell>
                        <TableCell>{a.createdAt}</TableCell>
                        <TableCell>{action}</TableCell>
                        <TableCell>{a.updatedAt}</TableCell>
                        <TableCell>{a.status}</TableCell>
                      </TableRow>
                    );
                  }}
                </InfiniteScroll>
              </TableBody>
            </Table>
          </Box>
        )}
      />
    </Content>
  );
}

export default ActivityContainer;
