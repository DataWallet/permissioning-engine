import React from 'react';
import {Button} from  'grommet';
import Container from '@datawallet/ui';
import SettingsModal from '@datawallet/ui/modals/permissioning-app/settings-modal';
import {storiesOf} from '@storybook/react';
import {MailOption, Location, Phone} from 'grommet-icons';

const permissionItems = [
  {
    name: "Email",
    description: "Allow us to contact you via Email",
    icon: <MailOption />,
    handleToggleChange: () => {},
    selected: true,
  },
  {
    name: "Location data",
    description: "Help us improve search and property directions",
    icon: <Location />,
    handleToggleChange: () => {},
    selected: false,
  },
  {
    name: "Phone",
    description: "Allow us contact you via your phone number",
    icon: <Phone />,
    handleToggleChange: () => {},
    selected: false,
  },

];
class SettingsModalStory extends React.Component {
  state = {
    visible: false
  }

  toggleModal = () => {
    this.setState({visible: !this.state.visible});
  }

  render () {
    return (
      <Container boxBackground="light-1">
        <Button label="click me!" onClick={this.toggleModal}/>
        <SettingsModal permissionItems={permissionItems} onDismiss={this.toggleModal} visible={this.state.visible}/>
      </Container>
    );
  }

}

storiesOf('Modals/Permissioning App', module)
.add('Settings', () => {return <SettingsModalStory />});
