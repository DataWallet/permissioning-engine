import React from 'react';
import Container from '@datawallet/ui/components/container';
import ConfirmModal from '@datawallet/ui/modals/confirm';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {Text} from 'grommet';
import theme from '../../utils/theme';

storiesOf('Modals/Confirm', module)
  .add('Default', () => (
    <Container boxBackground="light-1" theme={theme}>
      <ConfirmModal
        onDismiss={action('dismiss')}
        onConfirm={action('confirm')}
        renderHeader={() => (
          <Text size="xxlarge" weight={500} margin={{bottom: 'xsmall'}}>
            Are you sure about that?
          </Text>
        )}
        renderBody={() => (
          <Text>
            Turning of <strong>Awesome Use Case</strong> will affect{' '}
            <strong>awesome service</strong>. Only continue if you are sure.
          </Text>
        )}
      />
    </Container>
  ))
  .add('Alert', () => (
    <Container boxBackground="light-1" theme={theme}>
      <ConfirmModal
        onDismiss={action('dismiss')}
        onConfirm={action('confirm')}
        renderHeader={() => (
          <Text size="xxlarge" weight={500} margin={{bottom: 'xsmall'}}>
            Are you sure about that?
          </Text>
        )}
        renderBody={() => (
          <Text>
            Turning of <strong>Awesome Use Case</strong> will affect{' '}
            <strong>awesome service</strong>. Only continue if you are sure.
          </Text>
        )}
        alert
      />
    </Container>
  ))
  .add('Custom buttons', () => (
    <Container boxBackground="light-1" theme={theme}>
      <ConfirmModal
        onDismiss={action('dismiss')}
        onConfirm={action('confirm')}
        renderHeader={() => (
          <Text size="xxlarge" weight={500} margin={{bottom: 'xsmall'}}>
            Are you sure about that?
          </Text>
        )}
        renderBody={() => (
          <Text>
            Turning of <strong>Awesome Use Case</strong> will affect{' '}
            <strong>awesome service</strong>. Only continue if you are sure.
          </Text>
        )}
        confirmText="Aye"
        cancelText="Nay"
      />
    </Container>
  ))
  .add('Double Confirm', () => (
    <Container boxBackground="light-1" theme={theme}>
      <ConfirmModal
        onDismiss={action('dismiss')}
        onConfirm={action('confirm')}
        renderHeader={() => (
          <Text size="xxlarge" weight={500} margin={{bottom: 'xsmall'}}>
            Are you sure about that?
          </Text>
        )}
        renderBody={() => (
          <Text>
            Turning of <strong>Awesome Use Case</strong> will affect{' '}
            <strong>awesome service</strong>. Only continue if you are sure.
          </Text>
        )}
        requiresDoubleConfirm
      />
    </Container>
  ));
