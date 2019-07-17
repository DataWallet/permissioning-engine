import React, {useState} from 'react';
import Container from '@datawallet/ui';
import {storiesOf} from '@storybook/react';
import PermissionItem from '@datawallet/ui/components/permissioning-app/permission-item';

const ExampleContainer = () => {
  const [toggled, setToggled] = useState(true);
  return (
    <Container boxBackground="light-1">
      <PermissionItem
        name="Email"
        shortDescription="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin non odio commodo"
        description="these are all the ways in which GM would reach out to you to inform you about new product offerings"
        handleToggleChange={x => setToggled(x)}
        data={['Email', 'bla', 'bla2', 'bla3']}
        selected={toggled}
      />
    </Container>
  );
};

storiesOf('Components/Permissioning App', module)
  .add('Permission - Single Toggleable Item', () => <ExampleContainer />)
  .add('Permission - Mutlipe Items', () => (
    <Container boxBackground="light-1">
      <PermissionItem
        name="Email"
        description="Allow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via Email"
        shortDescription="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin non odio commodo"
        data={['Email', 'bla', 'bla2', 'bla3']}
        handleToggleChange={() => {}}
        selected
      />
      <PermissionItem
        name="Location data"
        description="Help us improve search and property directions"
        shortDescription="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin non odio commodo"
        data={['Email', 'bla', 'bla2', 'bla3']}
        handleToggleChange={() => {}}
        selected={false}
      />
      <PermissionItem
        name="Phone"
        description="Allow us contact you via your phone number"
        shortDescription="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin non odio commodo"
        data={['Email', 'bla', 'bla2', 'bla3']}
        handleToggleChange={() => {}}
        selected
      />
    </Container>
  ));
