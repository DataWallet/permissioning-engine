import React from 'react';
import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui/components/container';
import Identity from '@datawallet/ui/screens/identity';
import theme from '../../utils/theme';

const name = 'Joe Leclodo';
const emails = ['jo@leclo.do'];
const phones = ['+49123456789'];

storiesOf('Screens/Identity', module)
  .add('verified', () => (
    <Container boxBackground="dark-2" theme={theme}>
      <Identity
        companyName="Storybook Corp"
        name={name}
        emails={emails}
        phones={phones}
        onRequestForm={action('form')}
        verified
      />
    </Container>
  ))
  .add('unverified', () => (
    <Container boxBackground="dark-2" theme={theme}>
      <Identity
        companyName="Storybook Corp"
        name={name}
        emails={emails}
        phones={phones}
        onRequestForm={action('form')}
        verified={false}
      />
    </Container>
  ));
