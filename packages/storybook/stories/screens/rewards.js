import React from 'react';
import {Checkmark} from 'grommet-icons';
import Container from '@datawallet/ui/components/container';
import {storiesOf} from '@storybook/react';
import Rewards from '@datawallet/ui/screens/rewards';
import BG from '@datawallet/ui/images/img.png';
import theme from '../../utils/theme';

const dataSources = [
  {
    name: 'Facebook',
    data: ['Bla', 'Bla 2', 'Bla 3'],
    readyToUse: true,
  },
  {
    name: 'Amazon',
    data: ['Recent Purchases', 'Favourites'],
    readyToUse: true,
  },
];

storiesOf('Screens/Rewards', module)
  .add('New reward', () => (
    <Container boxBackground="dark-2" theme={theme}>
      <Rewards
        backgroundImage={BG}
        dataSources={dataSources}
        expires="Offer expires 23/08/2019"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
        title="Boost your Debit card with $25 Cash"
        tag={{text: 'New', bgColor: 'dark-4', color: 'primary', width: '3.5em'}}
      />
    </Container>
  ))
  .add('Ready to use', () => (
    <Container boxBackground="dark-2" theme={theme}>
      <Rewards
        backgroundImage={BG}
        dataSources={dataSources}
        expires="Offer expires 23/08/2019"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
        title="Boost your Debit card with $25 Cash"
        tag={{
          text: 'Ready to use',
          width: '7.3em',
          icon: <Checkmark size="small" color="light-1" />,
          bgColor: 'primary',
        }}
        readyToUse
      />
    </Container>
  ))
  .add('Awarded', () => (
    <Container boxBackground="dark-2" theme={theme}>
      <Rewards
        backgroundImage={BG}
        dataSources={dataSources}
        expires="Offer expires 23/08/2019"
        description="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
        title="Boost your Debit card with $25 Cash"
        tag={{
          text: 'Ready to use',
          width: '7.3em',
          icon: <Checkmark size="small" color="light-1" />,
          bgColor: 'primary',
        }}
        awarded
        readyToUse
      />
    </Container>
  ));
