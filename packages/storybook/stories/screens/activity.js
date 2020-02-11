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
    useCaseName: 'Direct Email Campaigns',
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
    id: 1,
    date: new Date('2019-12-06T09:29:55.936Z'),
    requestedTs: new Date('2019-12-06T09:29:55.936Z'),
    useCaseName: 'Knobgobblers',
    status: 'Resumed',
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
    id: 2.1,
    date: new Date('2019-12-06T09:29:55.936Z'),
    requestedTs: new Date('2019-12-06T09:29:55.936Z'),
    action: 'download',
    status: 'download-ready',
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
    id: 2.2,
    date: new Date('2019-12-06T09:29:55.936Z'),
    requestedTs: new Date('2019-12-06T09:29:55.936Z'),
    action: 'download',
    status: 'error',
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
    id: 2.3,
    date: new Date('2019-12-06T09:29:55.936Z'),
    requestedTs: new Date('2019-12-06T09:29:55.936Z'),
    action: 'download',
    status: 'pending',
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
    status: 'deleted',
    action: 'delete',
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
    id: 3.1,
    date: new Date('2019-12-06T09:29:55.936Z'),
    requestedTs: new Date('2019-12-06T09:29:55.936Z'),
    status: 'pending',
    action: 'delete',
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
    id: 3.2,
    date: new Date('2019-12-06T09:29:55.936Z'),
    requestedTs: new Date('2019-12-06T09:29:55.936Z'),
    status: 'error',
    action: 'delete',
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
    useCaseName: 'Direct Email Campaigns',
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
  ))
  .add('Empty', () => (
    <Container boxBackground="dark-2" theme={theme}>
      <Activity
        email="asdasds@assd.com"
        companyName="asdassd"
        activities={[]}
      />
    </Container>
  ))
  .add('With privacy url', () => (
    <Container boxBackground="dark-2" theme={theme}>
      <Activity
        email="asdasds@assd.com"
        companyName="asdassd"
        privacyUrl="http://example.com"
        activities={[]}
      />
    </Container>
  ));
