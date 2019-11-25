import React, {useState} from 'react';
import StoryRouter from 'storybook-react-router';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui/components/container';
import {storiesOf} from '@storybook/react';
import ManageDataDetails, {
  ManageDataDetailsPlaceholder,
} from '@datawallet/ui/screens/manage-data-details';
import theme from '../../utils/theme';
import StoryIntl from '../../utils/story-intl';

const txDetailsParams = {
  onDismiss: action('onDismiss'),
  blockChainMessage: 'AddOptedOutUseCaseToUser',
  blockChainMessageParams: [
    {
      description: 'Direct Email Campaigns',
      name: 'useCaseId',
      value: '547deaf7-7620-4434-95b3-58675999c4b7',
    },
    {
      description: 'Your Blockchain ID',
      name: 'sender',
      value: 'cosmos1xrrz0ex7zsvqfg3twdjx9m3zjmk36fnqe4wpgu',
    },
  ],
  blockNumber: '5513415',
  date: new Date(0 + new Date(0).getTimezoneOffset() * 60 * 1000),
  explorerUrl: 'https://example.org',
  transactionHash:
    '22140E794F78B853E29C810F7FE59260B610E845D0315E82F68162DCB8DD9C81',
};

const ModifiedByUserUseCase = () => {
  const [optedIn, setOptedIn] = useState(false);
  const [fetching, setFetching] = useState(false);
  return (
    <Container boxBackground="light-2" theme={theme}>
      <ManageDataDetails
        categoryId="storybook1"
        title="Some category title"
        subtitle="We use your data to improve ACME services and occasionally share some data with our partners. Choose how we can use your data with the settings below."
        onToggle={() => {
          setFetching(true);
          setTimeout(() => {
            setOptedIn(!optedIn);
            setFetching(false);
          }, 1000);
        }}
        useCases={[
          {
            name: 'Gps Coords',
            shortDescription:
              'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
            description:
              'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
            dataPointGroups: [
              {
                id: 'telemetry',
                name: 'Telemetry',
              },
            ],
            optedIn,
            fetching,
            txDetailsParams,
          },
          {
            handleToggleChange: () => {
              setFetching(true);
              setTimeout(() => {
                setOptedIn(!optedIn);
                setFetching(false);
              }, 1000);
            },
            name: 'Abs Metrics',
            shortDescription:
              'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
            description:
              'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
            dataPointGroups: [
              {
                id: 'telemetry',
                name: 'Telemetry',
              },
            ],
            optedIn,
            fetching,
            txDetailsParams,
          },
          {
            handleToggleChange: () => {
              setFetching(true);
              setTimeout(() => {
                setOptedIn(!optedIn);
                setFetching(false);
              }, 1000);
            },
            name: 'Gas Consumption',
            shortDescription:
              'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
            description:
              'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
            dataPointGroups: [
              {
                id: 'telemetry',
                name: 'Telemetry',
              },
            ],
            optedIn,
            fetching,
            txDetailsParams,
          },
        ]}
      />
    </Container>
  );
};
storiesOf('Screens/Use Cases', module)
  .addDecorator(StoryRouter())
  .addDecorator(StoryIntl())
  .add('! Loading', () => (
    <Container boxBackground="light-2" theme={theme}>
      <ManageDataDetailsPlaceholder
        onBackButtonClick={action('go-back')}
        placeholderCount={3}
      />
    </Container>
  ))
  .add('Default use cases', () => (
    <Container boxBackground="light-2" theme={theme}>
      <ManageDataDetails
        categoryId="storybook1"
        title="Some category title"
        subtitle="We use your data to improve ACME services and occasionally share some data with our partners. Choose how we can use your data with the settings below."
        onToggle={() => {}}
        onBackButtonClick={action('go-back')}
        useCases={[
          {
            name: 'Gps Coords',
            shortDescription:
              'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
            description:
              'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
            dataPointGroups: [
              {
                id: 'telemetry',
                name: 'Telemetry',
              },
            ],
            optedIn: false,
            fetching: false,
            txDetailsParams,
          },
          {
            name: 'Abs Metrics',
            shortDescription:
              'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
            description:
              'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
            dataPointGroups: [
              {
                id: 'telemetry',
                name: 'Telemetry',
              },
            ],
            optedIn: true,
            fetching: false,
            txDetailsParams,
          },
        ]}
      />
    </Container>
  ))
  .add('Use cases modified by user', () => <ModifiedByUserUseCase />);
