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
        shortDescription="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin non odio commodo"
        description="these are all the ways in which GM would reach out to you to inform you about new product offerings"
        handleToggleChange={() => {}}
        data={['Email', 'bla', 'bla2', 'bla3']}
        icon={<MailOption />}
        selected
      />
    </Container>
  ))
  .add('Permission - Mutlipe Items', () => (
    <Container boxBackground="light-1">
      <PermissionItem
        name="Email"
        description="Allow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via Email"
        shortDescription="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin non odio commodo"
        data={['Email', 'bla', 'bla2', 'bla3']}
        icon={<MailOption />}
        handleToggleChange={() => {}}
        selected
      />
      <PermissionItem
        name="Location data"
        description="Help us improve search and property directions"
        shortDescription="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin non odio commodo"
        data={['Email', 'bla', 'bla2', 'bla3']}
        icon={<Location />}
        handleToggleChange={() => {}}
        selected={false}
      />
      <PermissionItem
        name="Phone"
        description="Allow us contact you via your phone number"
        shortDescription="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin non odio commodo"
        data={['Email', 'bla', 'bla2', 'bla3']}
        icon={<Phone />}
        handleToggleChange={() => {}}
        selected
      />
    </Container>
  ));
