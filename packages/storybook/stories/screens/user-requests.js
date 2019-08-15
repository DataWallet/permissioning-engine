import React from 'react';
import Container from '@datawallet/ui';
import {storiesOf} from '@storybook/react';
import useTheme from '@datawallet/ui/use-theme';
import addCustomTheme from '@datawallet/ui/theme';
import Requests from '@datawallet/ui/screens/user-requests';

const requests = [{
  status: 'in_progress',
  requestDate: '07/08/2019 09:38',
  address: '244 *********, B******** *** 90210 CA USA',
  phone: '555 **** ***** 555',
  email: 'j*******s@springfieldpowerplant.com',
  type: 'look_up',
  downloadLink: null
}, {
  status: 'no_data_found',
  requestDate: '07/08/2019 09:38',
  statusDate: '09/08/2019 10:38',
  address: '244 *********, B******** *** 90210 CA USA',
  phone: '555 **** ***** 555',
  email: 'j*******s@springfieldpowerplant.com',
  type: 'look_up',
  downloadLink: null
}, {
  status: 'data_found',
  requestDate: '07/08/2019 09:38',
  statusDate: '09/08/2019 10:38',
  address: '244 *********, B******** *** 90210 CA USA',
  phone: '555 **** ***** 555',
  email: 'j*******s@springfieldpowerplant.com',
  type: 'look_up',
  downloadLink: null
}, {
  status: 'in_progress',
  requestDate: '07/08/2019 09:38',
  address: '244 *********, B******** *** 90210 CA USA',
  phone: '555 **** ***** 555',
  email: 'j*******s@springfieldpowerplant.com',
  type: 'download',
  downloadLink: null
}, {
  status: 'ready',
  requestDate: '07/08/2019 09:38',
  statusDate: '09/08/2019 10:38',
  address: '244 *********, B******** *** 90210 CA USA',
  phone: '555 **** ***** 555',
  email: 'j*******s@springfieldpowerplant.com',
  type: 'download',
  downloadLink: 'https://google.com'
}, {
  status: 'in_progress',
  requestDate: '07/08/2019 09:38',
  address: '244 *********, B******** *** 90210 CA USA',
  phone: '555 **** ***** 555',
  email: 'j*******s@springfieldpowerplant.com',
  type: 'deletion',
  downloadLink: null
}, {
  status: 'deleted',
  requestDate: '07/08/2019 09:38',
  statusDate: '09/08/2019 10:38',
  address: '244 *********, B******** *** 90210 CA USA',
  phone: '555 **** ***** 555',
  email: 'j*******s@springfieldpowerplant.com',
  type: 'deletion',
  downloadLink: null
}]

const RequestsScreenWithTheme =  () => {
  const theme = useTheme(() =>
    Promise.resolve(
      addCustomTheme({
        primary: '#E5B340',
      }),
    ),
  );
            return (
            
    <Container boxBackground="dark-2" theme={theme} gap="medium">
      <Requests requests={requests}/>
    </Container>
            )

}
storiesOf('Screens/User Requests', module)
.add('Default', () => <RequestsScreenWithTheme />)
.add('No requests', () => <Requests />)

