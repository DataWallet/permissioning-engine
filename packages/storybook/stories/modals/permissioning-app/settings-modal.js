import React, {useState} from 'react';
import {Button} from 'grommet';
import Container from '@datawallet/ui';
import SettingsModal from '@datawallet/ui/modals/permissioning-app/settings-modal';
import {storiesOf} from '@storybook/react';
import {Ad, Location} from 'grommet-icons';
import permissionItems from '../../__mock__/permission-items';
import theme from '../../../utils/theme';

const permissionCategories = [
  {
    categoryName: 'Marketing',
    categoryShortDescription:
      'these are all the ways in which GM would reach out to you to inform you about new product offerings',
    categoryDescription:
      'Allow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via Email,Allow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via Email',
    categoryIcon: <Ad />,
    data: ['Email', 'bla', 'bla2', 'bla3'],
    handleToggleChange: () => {},
    permissionItems,
    selected: true,
  },
  {
    categoryName: 'GPS',
    categoryShortDescription:
      'these are all the ways in which GM would reach out to you to inform you about new product offerings',
    categoryDescription:
      'Allow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via Email,Allow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via EmailAllow us to contact you via Email, Allow us to contact you via Email, Allow us to contact you via Email',
    categoryIcon: <Location />,
    data: ['Email', 'bla', 'bla2', 'bla3'],
    handleToggleChange: () => {},
    permissionItems,
    selected: true,
  },
];

const SettingsModalStory = () => {
  const [visible, setVisible] = useState(false);
  return (
    <Container boxBackground="light-1" theme={theme}>
      <Button label="click me!" onClick={() => setVisible(true)} />
      <SettingsModal
        permissionCategories={permissionCategories}
        onDismiss={() => setVisible(false)}
        visible={visible}
      />
    </Container>
  );
};
storiesOf('Modals/Permissioning App', module).add('Settings', () => (
  <SettingsModalStory />
));
