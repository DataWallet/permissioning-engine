import React from 'react';
import StoryRouter from 'storybook-react-router';
import Container from '@datawallet/ui';
import {storiesOf} from '@storybook/react';
import Activity from '@datawallet/ui/screens/activity';
import theme from '../../utils/theme';

const activities = [
  {
    id: 1,
    date: '23/08/2019 13:17',
    useCase: 'Direct Email Campaigns',
    status: 'Paused',
    href: '1',
    permissionDetailsParams: {
      blockChainId: '1',
      blockChainMessage: 'message',
      blockNumber: '1',
      date: 'date',
      explorerUrl: 'https://example.org',
      transactionHash: 'hash',
      useCaseId: 'marketing',
      useCaseName: 'Marketing',
    }
   },
  {
    id: 2,
    date: '23/08/2019 13:17',
    useCase: 'Data Download',
    status: 'Requested',
    href: '2',
    permissionDetailsParams: {
      blockChainId: '1',
      blockChainMessage: 'message',
      blockNumber: '1',
      date: 'date',
      explorerUrl: 'https://example.org',
      transactionHash: 'hash',
      useCaseId: 'marketing',
      useCaseName: 'Marketing',
    }
  },
  {
    id: 3,
    date: '23/08/2019 13:17',
    useCase: 'Data Deletion',
    status: 'Complete',
    href: '3',
    permissionDetailsParams: {
      blockChainId: '1',
      blockChainMessage: 'message',
      blockNumber: '1',
      date: 'date',
      explorerUrl: 'https://example.org',
      transactionHash: 'hash',
      useCaseId: 'marketing',
      useCaseName: 'Marketing',
    }
  },
  {
    id: 4,
    date: '23/08/2019 13:17',
    useCase: 'Direct Email Campaigns',
    status: 'Paused',
    href: '4',
    permissionDetailsParams: {
      blockChainId: '1',
      blockChainMessage: 'message',
      blockNumber: '1',
      date: 'date',
      explorerUrl: 'https://example.org',
      transactionHash: 'hash',
      useCaseId: 'marketing',
      useCaseName: 'Marketing',
    }
  },
];

storiesOf('Screens/Activity', module)
  .addDecorator(StoryRouter())
  .add('Default', () => (
    <Container boxBackground="dark-2" theme={theme}>
      <Activity activities={activities} />
    </Container>
  ));
