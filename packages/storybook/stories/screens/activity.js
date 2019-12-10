import React from 'react';
import StoryRouter from 'storybook-react-router';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui/components/container';
import {storiesOf} from '@storybook/react';
import Activity from '@datawallet/ui/screens/activity';
import theme from '../../utils/theme';

const activities = [
  {
    id: 1,
    date: new Date('2019-12-06T09:29:55.936Z'),
    requestedTs: new Date('2019-12-06T09:29:55.936Z'),
    useCase: 'Direct Email Campaigns',
    status: 'Paused',
    href: '1',
    txDetailsParams: {
      onDismiss: action('onDismiss'),
      blockChainMessage: 'message',
      blockChainMessageParams: [
        {
          description: 'Marketing',
          name: 'useCaseId',
          value: 'marketing',
        },
        {
          description: 'Your Blockchain ID',
          name: 'sender',
          value: 'cosmos1234',
        },
      ],
      blockNumber: '1',
      date: new Date(0 + new Date(0).getTimezoneOffset() * 60 * 1000),
      explorerUrl: 'https://example.org',
      transactionHash: 'hash',
    },
    dataPointGroups: [],
  },
  {
    id: 2,
    date: new Date('2019-12-06T09:29:55.936Z'),
    requestedTs: new Date('2019-12-06T09:29:55.936Z'),
    useCase: 'Data Download',
    status: 'Requested',
    href: '2',
    txDetailsParams: {
      onDismiss: action('onDismiss'),
      blockChainMessage: 'message',
      blockChainMessageParams: [
        {
          description: 'Marketing',
          name: 'useCaseId',
          value: 'marketing',
        },
        {
          description: 'Your Blockchain ID',
          name: 'sender',
          value: 'cosmos1234',
        },
      ],
      blockNumber: '1',
      date: new Date(0 + new Date(0).getTimezoneOffset() * 60 * 1000),
      explorerUrl: 'https://example.org',
      transactionHash: 'hash',
    },
    dataPointGroups: [],
  },
  {
    id: 3,
    date: new Date('2019-12-06T09:29:55.936Z'),
    requestedTs: new Date('2019-12-06T09:29:55.936Z'),
    useCase: 'Data Deletion',
    status: 'Complete',
    href: '3',
    txDetailsParams: {
      onDismiss: action('onDismiss'),
      blockChainMessage: 'message',
      blockChainMessageParams: [
        {
          description: 'Marketing',
          name: 'useCaseId',
          value: 'marketing',
        },
        {
          description: 'Your Blockchain ID',
          name: 'sender',
          value: 'cosmos1234',
        },
      ],
      blockNumber: '1',
      date: new Date(0 + new Date(0).getTimezoneOffset() * 60 * 1000),
      explorerUrl: 'https://example.org',
      transactionHash: 'hash',
    },
    dataPointGroups: [],
  },
  {
    id: 4,
    date: new Date('2019-12-06T09:29:55.936Z'),
    requestedTs: new Date('2019-12-06T09:29:55.936Z'),
    useCase: 'Direct Email Campaigns',
    status: 'Paused',
    href: '4',
    txDetailsParams: {
      onDismiss: action('onDismiss'),
      blockChainMessage: 'message',
      blockChainMessageParams: [
        {
          description: 'Marketing',
          name: 'useCaseId',
          value: 'marketing',
        },
        {
          description: 'Your Blockchain ID',
          name: 'sender',
          value: 'cosmos1234',
        },
      ],
      blockNumber: '1',
      date: new Date(0 + new Date(0).getTimezoneOffset() * 60 * 1000),
      explorerUrl: 'https://example.org',
      transactionHash: 'hash',
    },
    dataPointGroups: [],
  },
];

storiesOf('Screens/Activity', module)
  .addDecorator(StoryRouter())
  .add('Default', () => (
    <Container boxBackground="dark-2" theme={theme}>
      <Activity
        email="asdasds@assd.com"
        companyName="asdassd"
        activities={activities}
      />
    </Container>
  ));
