import React from 'react';
import Container from '@datawallet/ui';
import PermissionCategory, {
  PlaceholderPermissionCategory,
} from '@datawallet/ui/components/permissioning-app/permission-category';
import {storiesOf} from '@storybook/react';
import {Ad} from 'grommet-icons';
import permissionItems from '../../__mock__/permission-items';

storiesOf('Components/Permissioning App', module)
  .add('Permission - Single Category', () => (
    <Container boxBackground="light-1">
      <PermissionCategory
        categoryName="Marketing"
        categoryShortDescription="these are all the ways in which GM would reach out to you to inform you about new product offerings"
        categoryDescription="Allow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via Email,Allow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via Email"
        categoryIcon={<Ad />}
        handleToggleChange={() => {}}
        data={['Email', 'bla', 'bla2', 'bla3']}
        permissionItems={permissionItems}
        selected
      />
    </Container>
  ))
  .add('Permission - Mutlipe Categories', () => (
    <Container boxBackground="light-1">
      <PermissionCategory
        categoryName="Marketing"
        categoryShortDescription="these are all the ways in which GM would reach out to you to inform you about new product offerings"
        categoryDescription="Allow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via Email,Allow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via Email"
        categoryIcon={<Ad />}
        data={['Email', 'bla', 'bla2', 'bla3']}
        handleToggleChange={() => {}}
        permissionItems={permissionItems}
        selected
      />
      <PermissionCategory
        categoryName="Marketing"
        categoryShortDescription="these are all the ways in which GM would reach out to you to inform you about new product offerings"
        categoryDescription="Allow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via Email,Allow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via Email"
        categoryIcon={<Ad />}
        data={['Email', 'bla', 'bla2', 'bla3']}
        handleToggleChange={() => {}}
        selected={false}
        permissionItems={permissionItems}
      />
      <PermissionCategory
        categoryName="Marketing"
        categoryShortDescription="these are all the ways in which GM would reach out to you to inform you about new product offerings"
        categoryDescription="Allow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via Email,Allow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via Email"
        categoryIcon={<Ad />}
        data={['Email', 'bla', 'bla2', 'bla3']}
        handleToggleChange={() => {}}
        permissionItems={permissionItems}
        selected
      />
    </Container>
  ))
  .add('Permission - Loading', () => (
    <Container boxBackground="light-1">
      <PlaceholderPermissionCategory />
    </Container>
  ));
