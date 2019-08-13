import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui';
import Identity from '@datawallet/ui/components/permissioning-app/identity';
import theme from '../../utils/theme';

const name = 'Joe Leclodo';
const emails = ['jo@leclo.do'];
const phones = ['+49123456789'];

storiesOf('Screens/Identity', module).add('Home', () => (
  <Container boxBackground="light-1" theme={theme}>
    <Identity
      name={name}
      emails={emails}
      phones={phones}
      onRequestForm={action('form')}
    />
  </Container>
));
