import React from 'react';
import Container from '@datawallet/ui';
import PermissionItem from '@datawallet/ui/components/permissioning-app/permission-item';
import {storiesOf} from '@storybook/react';
import {MailOption, Location, Phone} from 'grommet-icons';

storiesOf('Components/Permissioning App', module)
  .add('Permission - Single Item', () => (
    <Container boxBackground="light-1">
      <PermissionItem
        name="Email"
        description="Allow us to contact you via Email"
        icon={<MailOption />}
        handleToggleChange={() => {}}
        selected
      />
    </Container>
  ))
  .add('Permission - Mutlipe Items', () => (
    <Container boxBackground="light-1">
      <PermissionItem
        name="Email"
        description="Allow us to contact you via Email"
        icon={<MailOption />}
        handleToggleChange={() => {}}
        selected
      />
      <PermissionItem
        name="Location data"
        description="Help us improve search and property directions"
        icon={<Location />}
        handleToggleChange={() => {}}
        selected={false}
      />
      <PermissionItem
        name="Phone"
        description="Allow us contact you via your phone number"
        icon={<Phone />}
        handleToggleChange={() => {}}
        selected
      />
    </Container>
  ));
