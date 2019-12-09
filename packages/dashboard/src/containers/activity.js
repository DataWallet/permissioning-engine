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

function StyledRow({columns, index}) {
  const backgroundColor = index % 2 === 1 ? '#ddd' : '#fff';

  return (
    <TableRow style={{backgroundColor}}>
      <TableCell>
        <p style={{whiteSpace: 'nowrap'}}>{columns[0]}</p>
      </TableCell>
      <TableCell>
        <p style={{whiteSpace: 'nowrap'}}>{columns[1]}</p>
      </TableCell>
      <TableCell>
        <p style={{whiteSpace: 'nowrap'}}>{columns[2]}</p>
      </TableCell>
      <TableCell>
        <p style={{whiteSpace: 'nowrap'}}>{columns[3]}</p>
      </TableCell>
      <TableCell>
        <p style={{whiteSpace: 'nowrap'}}>{columns[4]}</p>
      </TableCell>
    </TableRow>
  );
}

const defaultSearchParams = {
  userId: '',
  sort: 'createdAt',
  desc: true,
  page: 0,
  limit: 10,
};

function ActivityContainer() {
  const {
    activity,
    fetchActivity,
    clearActivity,
    fetching,
  } = Activity.useContainer();
  const [searchParams, setSearchParams] = useState(defaultSearchParams);
  const step = 5;

  useEffect(() => {
    fetchActivity(searchParams);
  }, [fetchActivity, searchParams]);

  const onInputChange = evt => {
    clearActivity();
    setSearchParams({
      ...defaultSearchParams,
      userId: evt.target.value,
    });
  };
  const onClick = () => {
    clearActivity();
    fetchActivity(searchParams);
  };

  const onHeaderClick = type => () => {
    clearActivity();
    setSearchParams(params => ({
      ...defaultSearchParams,
      sort: type,
      desc: params.sort === type ? !params.desc : true,
    }));
  };

  const onMore = () => {
    setSearchParams(params => ({
      ...params,
      page: params.page + 1,
    }));
  };

  return (
    <Content>
      <RoundedBox
        containerBoxStyle={{fill: 'vertical'}}
        containerBorder={{fill: 'vertical'}}
        contentBoxStyle={{
          fill: 'vertical',
          width: 'xxlarge',
          overflow: {
            horizontal: 'scroll',
          },
        }}
        headerRender={() => (
          <Box direction="row" justify="around">
            <FormField
              placeholder="User ID"
              value={searchParams.userId}
              name="User ID"
              onChange={onInputChange}
              width="30em"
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
        )}
        render={() => (
          <Box pad={{horizontal: 'large'}}>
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
                <InfiniteScroll items={activity} onMore={onMore} step={step}>
                  {(a, index) => {
                    if (fetching) {
                      return <div />;
                    }
                    if (a.useCaseId && a.optIn !== undefined) {
                      return (
                        <StyledRow
                          columns={[
                            a.userId,
                            a.createdAt,
                            `${
                              a.optIn ? 'opted into' : 'opted out of'
                            } use case ${a.useCaseId}`,
                            a.updatedAt,
                            null,
                          ]}
                          index={index}
                        />
                      );
                    }

                    if (a.dataPointGroupIds) {
                      return (
                        <StyledRow
                          columns={[
                            a.userId,
                            a.createdAt,
                            `requested to ${a.action} ${a.dataPointGroupIds.length} data points`,
                            a.updatedAt,
                            a.status,
                          ]}
                          index={index}
                        />
                      );
                    }

                    return (
                      <StyledRow
                        columns={[
                          a.userId,
                          a.createdAt,
                          `requested a lookup of their data`,
                          a.updatedAt,
                          a.status,
                        ]}
                        index={index}
                      />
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
