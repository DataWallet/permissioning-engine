import React from 'react';
import StoryRouter from 'storybook-react-router';
import Container from '@datawallet/ui';
import {storiesOf} from '@storybook/react';
import ManageDataDetails, {
  ManageDataDetailsPlaceholder,
} from '@datawallet/ui/screens/manage-data-details';
import theme from '../../utils/theme';
import StoryIntl from '../../utils/story-intl';

storiesOf('Screens/Use Cases', module)
  .addDecorator(StoryRouter())
  .addDecorator(StoryIntl())
  .add('Loading', () => (
    <Container boxBackground="light-2" theme={theme}>
      <ManageDataDetailsPlaceholder placeholderCount={3} />
    </Container>
  ))
  .add('Default', () => (
    <Container boxBackground="light-2" theme={theme}>
      <ManageDataDetails
        title="Some category title"
        subtitle="We use your data to improve GM services and occasionally share some data with our partners. Choose how we can use your data with the settings below."
        items={[
          {
            name: 'Gps Coords',
            shortDescription:
              'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
            description:
              'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
            data: ['Gps Data', 'Car Model'],
          },
          {
            name: 'Abs Metrics',
            shortDescription:
              'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
            description:
              'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
            data: ['Tires', 'Inches'],
          },
          {
            name: 'Gas Consumption',
            shortDescription:
              'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
            description:
              'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum. Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
            data: ['Gas', 'Average Speed'],
          },
        ]}
      />
    </Container>
  ));
