import React from 'react';
import Container from '@datawallet/ui/components/container';
import Content from '@datawallet/ui/components/dashboard/content';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import RequestActivity from '@datawallet/ui/screens/admin/home/request-activity';
import IncomingRequests from '@datawallet/ui/screens/admin/home/incoming-requests';
import ResolvedRequests from '@datawallet/ui/screens/admin/home/resolved-requests';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import theme from '../../../utils/theme';

function getRandomInt(min, max) {
  const mn = Math.ceil(min);
  const mx = Math.floor(max);
  return Math.floor(Math.random() * (mx - mn)) + mn;
}

let data = [...Array(45).keys()].map(num => ({
  daysUntilDue: num,
  count: getRandomInt(5, 100),
}));

data = [
  {
    daysUntilDue: -4,
    count: 20,
  },
  {
    daysUntilDue: -3,
    count: 5,
  },
  {
    daysUntilDue: -2,
    count: 7,
  },
  {
    daysUntilDue: -1,
    count: 4,
  },
  ...data,
];

const superSparse = [
  {
    daysUntilDue: 44,
    count: 1,
  },
  // {
  //   daysUntilDue: 30,
  //   count: 2,
  // },
];

const sparseData = [
  {
    daysUntilDue: 44,
    count: 2,
  },
  {
    daysUntilDue: 1,
    count: 5,
  },
  {
    daysUntilDue: 13,
    count: 7,
  },
  {
    daysUntilDue: -1,
    count: 4,
  },
];

const requestsData = [
  {
    createdAt: '2020-01-10T23:00:00.000Z',
    count: 20,
  },
  {
    createdAt: '2020-01-11T23:00:00.000Z',
    count: 30,
  },
  {
    createdAt: '2020-01-12T23:00:00.000Z',
    count: 12,
  },
  {
    createdAt: '2020-01-13T23:00:00.000Z',
    count: 18,
  },
  {
    createdAt: '2020-01-14T23:00:00.000Z',
    count: 22,
  },
  {
    createdAt: '2020-01-17T23:00:00.000Z',
    count: 31,
  },
  {
    createdAt: '2020-01-18T23:00:00.000Z',
    count: 15,
  },
];
const FILTERS = [
  {
    label: '1W',
    value: 123123,
  },
  {
    label: '1M',
    value: 241241,
  },
  {
    label: '1Y',
    value: 241241,
  },
];
storiesOf('Screens/Admin/Home', module)
  .add('Request Activity', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <Content>
          <RoundedBox
            contentBoxStyle={{width: 'xxlarge'}}
            render={() => (
              <RequestActivity
                formattedData={data}
                rawData={data}
                averageResolveTime={20}
              />
            )}
          />
        </Content>
      </Container>
    );
  })
  .add('Request Activity - Empty', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <Content>
          <RoundedBox
            contentBoxStyle={{width: 'xxlarge'}}
            render={() => (
              <RequestActivity
                formattedData={[]}
                rawData={[]}
                averageResolveTime={null}
              />
            )}
          />
        </Content>
      </Container>
    );
  })
  .add("Request Activity - Blazin' Fast resolve time", () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <Content>
          <RoundedBox
            contentBoxStyle={{width: 'xxlarge'}}
            render={() => (
              <RequestActivity
                formattedData={[]}
                rawData={[]}
                averageResolveTime={1}
              />
            )}
          />
        </Content>
      </Container>
    );
  })
  .add('Request Activity - Sparse', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <Content>
          <RoundedBox
            contentBoxStyle={{width: 'xxlarge'}}
            render={() => (
              <RequestActivity
                formattedData={sparseData}
                rawData={sparseData}
                averageResolveTime={1}
              />
            )}
          />
        </Content>
      </Container>
    );
  })
  .add('Request Activity - Super Sparse', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <Content>
          <RoundedBox
            contentBoxStyle={{width: 'xxlarge'}}
            render={() => (
              <RequestActivity
                formattedData={superSparse}
                rawData={superSparse}
                averageResolveTime={1}
              />
            )}
          />
        </Content>
      </Container>
    );
  })
  .add('Incoming Requests', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <Content>
          <RoundedBox
            contentBoxStyle={{width: 'xxlarge'}}
            render={() => (
              <IncomingRequests
                deleteRequests={requestsData}
                downloadRequests={requestsData}
                lookupRequests={requestsData}
                onFilterChange={action('Filter')}
                selectedFilter={{label: '1M', value: 30}}
                filters={FILTERS}
              />
            )}
          />
        </Content>
      </Container>
    );
  })
  .add('Resolved Requests', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <Content>
          <RoundedBox
            contentBoxStyle={{width: 'xxlarge'}}
            render={() => (
              <ResolvedRequests
                deleteRequests={requestsData}
                downloadRequests={requestsData}
                lookupRequests={requestsData}
                onFilterChange={action('Filter')}
                selectedFilter={{label: '1M', value: 30}}
                filters={FILTERS}
              />
            )}
          />
        </Content>
      </Container>
    );
  })
  .add('All', () => {
    return (
      <Container boxBackground="light-2" theme={theme}>
        <Content>
          <RoundedBox
            contentBoxStyle={{width: 'xxlarge'}}
            render={() => (
              <RequestActivity
                formattedData={data}
                rawData={data}
                averageResolveTime={20}
              />
            )}
          />
          <RoundedBox
            contentBoxStyle={{width: 'xxlarge'}}
            render={() => (
              <IncomingRequests
                deleteRequests={requestsData}
                downloadRequests={requestsData}
                lookupRequests={requestsData}
                onFilterChange={action('Filter')}
                selectedFilter={{label: '1M', value: 30}}
                filters={FILTERS}
              />
            )}
          />
          <RoundedBox
            contentBoxStyle={{width: 'xxlarge'}}
            render={() => (
              <ResolvedRequests
                deleteRequests={requestsData}
                downloadRequests={requestsData}
                lookupRequests={requestsData}
                onFilterChange={action('Filter')}
                selectedFilter={{label: '1M', value: 30}}
                filters={FILTERS}
              />
            )}
          />
        </Content>
      </Container>
    );
  });
