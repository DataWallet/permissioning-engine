import React from 'react';
import StoryRouter from 'storybook-react-router';
import Container from '@datawallet/ui/components/container';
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
    txDetailsParams: {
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
      date: 'date',
      explorerUrl: 'https://example.org',
      transactionHash: 'hash',
    },
  },
  {
    id: 2,
    date: '23/08/2019 13:17',
    useCase: 'Data Download',
    status: 'Requested',
    href: '2',
    txDetailsParams: {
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
      date: 'date',
      explorerUrl: 'https://example.org',
      transactionHash: 'hash',
    },
  },
  {
    id: 3,
    date: '23/08/2019 13:17',
    useCase: 'Data Deletion',
    status: 'Complete',
    href: '3',
    txDetailsParams: {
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
      date: 'date',
      explorerUrl: 'https://example.org',
      transactionHash: 'hash',
    },
  },
  {
    id: 4,
    date: '23/08/2019 13:17',
    useCase: 'Direct Email Campaigns',
    status: 'Paused',
    href: '4',
    txDetailsParams: {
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
      date: 'date',
      explorerUrl: 'https://example.org',
      transactionHash: 'hash',
    },
  },
];

storiesOf('Screens/Activity', module)
  .addDecorator(StoryRouter())
  .add('Default', () => (
    <Container boxBackground="dark-2" theme={theme}>
      <Activity activities={activities} />
    </Container>
  ));
