import React from 'react';
import Container from '@datawallet/ui';
import PermissionHistoryItem from '@datawallet/ui/components/permissioning-app/permission-history-item';
import {storiesOf} from '@storybook/react';

storiesOf('Components/Permissioning App', module)
  .add('Permission History - Item - Selected', () => (
    <Container boxBackground="light-1">
      <PermissionHistoryItem name="Email" selected />
    </Container>
  ))
  .add('Permission History - Item - Not selected', () => (
    <Container boxBackground="light-1">
      <PermissionHistoryItem name="Email" selected={false} />
    </Container>
  ));
