import React from 'react';
import {STATUSES, ACTIONS} from '@datawallet/constants/cosmos';
import Container from '@datawallet/ui';
import {storiesOf} from '@storybook/react';
import useTheme from '@datawallet/ui/use-theme';
import addCustomTheme from '@datawallet/ui/theme';
import Requests from '@datawallet/ui/screens/user-requests';

const requests = [
  {
    status: STATUSES.PENDING,
    requestedTs: new Date(0).getTime(),
    address: '244 *********, B******** *** 90210 CA USA',
    phone: '555 **** ***** 555',
    email: 'j*******s@springfieldpowerplant.com',
    type: ACTIONS.LOOKUP,
    link: null,
  },
  {
    status: STATUSES.NO_DATA_FOUND,
    requestedTs: new Date(0).getTime(),
    doneTs: new Date(24 * 60 * 60 * 1000).getTime(),
    address: '244 *********, B******** *** 90210 CA USA',
    phone: '555 **** ***** 555',
    email: 'j*******s@springfieldpowerplant.com',
    type: ACTIONS.LOOKUP,
    link: null,
  },
  {
    status: STATUSES.DATA_FOUND,
    requestedTs: new Date(0).getTime(),
    doneTs: new Date(24 * 60 * 60 * 1000).getTime(),
    address: '244 *********, B******** *** 90210 CA USA',
    phone: '555 **** ***** 555',
    email: 'j*******s@springfieldpowerplant.com',
    type: ACTIONS.LOOKUP,
    link: null,
  },
  {
    status: STATUSES.PENDING,
    requestedTs: new Date(0).getTime(),
    address: '244 *********, B******** *** 90210 CA USA',
    phone: '555 **** ***** 555',
    email: 'j*******s@springfieldpowerplant.com',
    type: ACTIONS.DOWNLOAD,
    link: null,
  },
  {
    status: STATUSES.DOWNLOAD_READY,
    requestedTs: new Date(0).getTime(),
    doneTs: new Date(24 * 60 * 60 * 1000).getTime(),
    address: '244 *********, B******** *** 90210 CA USA',
    phone: '555 **** ***** 555',
    email: 'j*******s@springfieldpowerplant.com',
    type: ACTIONS.DOWNLOAD,
    link: 'https://google.com',
  },
  {
    status: STATUSES.PENDING,
    requestedTs: new Date(0).getTime(),
    address: '244 *********, B******** *** 90210 CA USA',
    phone: '555 **** ***** 555',
    email: 'j*******s@springfieldpowerplant.com',
    type: 'deletion',
    link: null,
  },
  {
    status: STATUSES.DELETED,
    requestedTs: new Date(0).getTime(),
    doneTs: new Date(24 * 60 * 60 * 1000).getTime(),
    address: '244 *********, B******** *** 90210 CA USA',
    phone: '555 **** ***** 555',
    email: 'j*******s@springfieldpowerplant.com',
    type: ACTIONS.DELETE,
    link: null,
  },
];

const RequestsScreenWithTheme = () => {
  const theme = useTheme(() =>
    Promise.resolve(
      addCustomTheme({
        primary: '#E5B340',
      }),
    ),
  );
  return (
    <Container boxBackground="dark-2" theme={theme} gap="medium">
      <Requests requests={requests} />
    </Container>
  );
};
storiesOf('Screens/User Requests', module)
  .add('Default', () => <RequestsScreenWithTheme />)
  .add('No requests', () => <Requests />);
