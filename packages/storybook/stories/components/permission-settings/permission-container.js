import React from 'react';
import StoryRouter from 'storybook-react-router';
import {action} from '@storybook/addon-actions';
import Container from '@datawallet/ui';
import {Box} from 'grommet';
import {storiesOf} from '@storybook/react';
import {ReactComponent as Reload} from '@datawallet/ui/svg/reload.svg';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import PermissionCategory from '@datawallet/ui/components/permissioning-app/permission-category';
import PermissionRequest from '@datawallet/ui/components/permissioning-app/permission-request';
import PermissionItem, {
  PermissionItemPlaceholder,
} from '@datawallet/ui/components/permissioning-app/permission-item';
import DataPointGroups from '@datawallet/ui/components/permissioning-app/data-point-groups';
import theme from '../../../utils/theme';

const onChange = action('data-point-change');

const dataPointGroups = [
  {
    id: 'id',
    heading: 'GM ID account and vehicle information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: true,
  },
  {
    id: 'onstar',
    heading: 'GM Onstar Services information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: false,
  },
  {
    id: 'telemetry',
    heading: 'Vehicle Telemetry information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: false,
  },
  {
    id: 'ads',
    heading: 'Advertising Partner information',
    description:
      'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    selected: true,
  },
];

storiesOf('Components/Permission Settings/Container', module)
  .addDecorator(StoryRouter())
  .add('With permission categories', () => (
    <Container boxBackground="dark-2" theme={theme}>
      <Box pad={{vertical: 'small', horizontal: 'small'}}>
        <RoundedBox
          render={() => {
            return (
              <>
                <PermissionCategory
                  id="marketing"
                  name="Marketing and communications"
                  description="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum."
                />
                <PermissionCategory
                  id="emergency"
                  name="Emergency Services"
                  description="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum."
                />
                <PermissionCategory
                  id="location"
                  name="Locations Services"
                  description="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum."
                />
                <PermissionCategory
                  id="engineering"
                  name="Engineering and product imporvement"
                  description="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum."
                />
                <PermissionCategory
                  id="sharing"
                  name="Data sharing with our partners"
                  description="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum."
                  border={{style: 'hidden'}}
                />
              </>
            );
          }}
        />
      </Box>
    </Container>
  ))
  .add('With download request', () => (
    <Container boxBackground="dark-2" theme={theme}>
      <Box pad={{vertical: 'small', horizontal: 'small'}}>
        <RoundedBox
          render={() => {
            return (
              <PermissionRequest
                title="Your data download progress"
                heading="Preparing your data download"
                requestedAt="12/08/2019 9:30 AM"
                status="Your download can take up to 7 days to process. Please be patient"
                statusIcon={<Reload />}
              />
            );
          }}
        />
      </Box>
    </Container>
  ))
  .add('With deletion request', () => (
    <Container boxBackground="dark-2" theme={theme}>
      <Box pad={{vertical: 'small', horizontal: 'small'}}>
        <RoundedBox
          render={() => {
            return (
              <PermissionRequest
                title="Your data deletion progress"
                heading="Waiting for download"
                requestedAt="12/08/2019 9:30 AM"
                status="Currently waiting on download before completing deletion."
              />
            );
          }}
        />
      </Box>
    </Container>
  ))
  .add('With permission item', () => (
    <Container boxBackground="dark-2" theme={theme}>
      <Box pad={{vertical: 'small', horizontal: 'small'}}>
        <RoundedBox
          render={() => {
            return (
              <PermissionItem
                name="Direct Email Campaings"
                shortDescription="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum."
                description="Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum."
                handleToggleChange={() => {}}
                selected
                data={['Email address', 'Home Address', 'Names']}
                optedIn={false}
              />
            );
          }}
        />
      </Box>
    </Container>
  ))
  .add('! With loading permission item', () => (
    <Container boxBackground="dark-2" theme={theme}>
      <Box pad={{vertical: 'small', horizontal: 'small'}}>
        <RoundedBox
          render={() => {
            return <PermissionItemPlaceholder />;
          }}
        />
      </Box>
    </Container>
  ))
  .add('With data point', () => (
    <Container boxBackground="dark-2" theme={theme}>
      <Box pad={{vertical: 'small', horizontal: 'small'}}>
        <RoundedBox
          render={() => {
            return (
              <DataPointGroups
                dataPointGroups={dataPointGroups}
                onChange={onChange}
              />
            );
          }}
        />
      </Box>
    </Container>
  ));
