import React from 'react';
import {STATUSES, ACTIONS} from '@datawallet/constants/cosmos';
import Container from '@datawallet/ui/components/container';
import {storiesOf} from '@storybook/react';
import addCustomTheme from '@datawallet/ui/theme';
import Requests from '@datawallet/ui/screens/user-requests';

const requestedTs = new Date(
  0 + new Date(0).getTimezoneOffset() * 60 * 1000,
).toISOString();
const requests = [
  {
    status: STATUSES.PENDING,
    requestedTs,
    address: '244 *********, B******** *** 90210 CA USA',
    phone: '555 **** ***** 555',
    email: 'j*******s@springfieldpowerplant.com',
    action: ACTIONS.LOOKUP,
    link: null,
  },
  {
    status: STATUSES.NO_DATA_FOUND,
    requestedTs,
    doneTs: new Date(
      24 * 60 * 60 * 1000 + new Date(0).getTimezoneOffset() * 60 * 1000,
    ).toISOString(),
    address: '244 *********, B******** *** 90210 CA USA',
    phone: '555 **** ***** 555',
    email: 'j*******s@springfieldpowerplant.com',
    action: ACTIONS.LOOKUP,
    link: null,
  },
  {
    status: STATUSES.DATA_FOUND,
    requestedTs,
    doneTs: new Date(
      24 * 60 * 60 * 1000 + new Date(0).getTimezoneOffset() * 60 * 1000,
    ).toISOString(),
    address: '244 *********, B******** *** 90210 CA USA',
    phone: '555 **** ***** 555',
    email: 'j*******s@springfieldpowerplant.com',
    action: ACTIONS.LOOKUP,
    link: null,
  },
  {
    status: STATUSES.PENDING,
    requestedTs,
    address: '244 *********, B******** *** 90210 CA USA',
    phone: '555 **** ***** 555',
    email: 'j*******s@springfieldpowerplant.com',
    action: ACTIONS.DOWNLOAD,
    link: null,
  },
  {
    status: STATUSES.DOWNLOAD_READY,
    requestedTs,
    doneTs: new Date(
      24 * 60 * 60 * 1000 + new Date(0).getTimezoneOffset() * 60 * 1000,
    ).toISOString(),
    address: '244 *********, B******** *** 90210 CA USA',
    phone: '555 **** ***** 555',
    email: 'j*******s@springfieldpowerplant.com',
    action: ACTIONS.DOWNLOAD,
    link: 'https://google.com',
  },
  {
    status: STATUSES.PENDING,
    requestedTs,
    address: '244 *********, B******** *** 90210 CA USA',
    phone: '555 **** ***** 555',
    email: 'j*******s@springfieldpowerplant.com',
    action: ACTIONS.DELETE,
    dataPointGroups: [{id: '123', name: 'Lorem Ipsum'}],
    link: null,
  },
  {
    status: STATUSES.PENDING,
    requestedTs,
    address: '244 *********, B******** *** 90210 CA USA',
    phone: '555 **** ***** 555',
    email: 'j*******s@springfieldpowerplant.com',
    action: ACTIONS.DOWNLOAD,
    dataPointGroups: [
      {id: '123', name: 'Lorem Ipsum'},
      {id: '456', name: 'Lorem Ipsum'},
      {id: '789', name: 'Lorem Ipsum'},
      {id: '147', name: 'Lorem Ipsum'},
      {id: '258', name: 'Lorem Ipsum'},
      {id: '369', name: 'Lorem Ipsum'},
      {id: '741', name: 'Lorem Ipsum'},
      {id: '852', name: 'Lorem Ipsum'},
      {id: '963', name: 'Lorem Ipsum'},
    ],
    link: null,
  },
  {
    status: STATUSES.DELETED,
    requestedTs,
    doneTs: new Date(
      24 * 60 * 60 * 1000 + new Date(0).getTimezoneOffset() * 60 * 1000,
    ).toISOString(),
    address: '244 *********, B******** *** 90210 CA USA',
    phone: '555 **** ***** 555',
    email: 'j*******s@springfieldpowerplant.com',
    action: ACTIONS.DELETE,
    link: null,
  },
];

const RequestsScreenWithTheme = () => {
  const theme = addCustomTheme({
    primary: '#E5B340',
  });

  return (
    <Container boxBackground="dark-2" theme={theme} gap="medium">
      <Requests requests={requests} />
    </Container>
  );
};
storiesOf('Screens/User Requests', module)
  .add('Default', () => <RequestsScreenWithTheme />)
  .add('No requests', () => <Requests />);
