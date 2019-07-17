import React from 'react';
import Container from '@datawallet/ui';
import {storiesOf} from '@storybook/react';
import Layout from '@datawallet/ui/components/permissioning-app/layout';

storiesOf('Components/Permissioning App/Layout', module).add(
  'Permission History - Item - Not selected',
  () => (
    <Container boxBackground="dark-2">
      <Layout />
    </Container>
  ),
);
