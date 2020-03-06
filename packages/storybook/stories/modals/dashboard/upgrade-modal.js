import React from 'react';
import Container from '@datawallet/ui/components/container';
import UpgradeModal from '@datawallet/ui/modals/dashboard/upgrade';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import theme from '../../../utils/theme';

storiesOf('Modals/Upgrade', module).add('Default', () => (
  <Container boxBackground="light-1" theme={theme}>
    <UpgradeModal
      onDismiss={() => {}}
      redirect={action('redirect-to-billing')}
    />
  </Container>
));
