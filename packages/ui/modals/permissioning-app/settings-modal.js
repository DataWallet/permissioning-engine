import React from 'react';
import {Anchor, Button as GrommetButton, Box,  Layer, Text} from 'grommet';
import {Close, History} from 'grommet-icons';
import Button from  '../../components/button';
import PropTypes from 'prop-types';
import PermissionItem from '../../components/permissioning-app/permission-item';

const SettingsModal = ({
  visible,
  onDismiss,
  permissionItems,
}) => {
  return (
    <Box
      background="white"
      direction="row"
    >
      <Layer onEsc={onDismiss} onClickOutside={onDismiss}>
        <Box round="small" background="white">
          <Box align="end">
            <GrommetButton onClick={onDismiss} icon={<Close size="small" />} />
          </Box>
          <Box height="xsmall" align="center" border={{side: "bottom", color: "dark-5"}} pad={{vertical: "medium", horizontal: "medium"}}>
            <Text weight="bold">Set your data permissions</Text>
          </Box>
          <Box >
            {permissionItems.map(({name, icon, description, handleToggleChange, selected}) =>
               <PermissionItem
                 key={name}
                 name={name}
                 icon={icon}
                 description={description}
                 handleToggleChange={handleToggleChange}
                 selected
                />
            )}
          </Box>
          <Box align="center" pad={{vertical: "medium"}}>
            <Button label={<Text weight="bold">Save settings</Text>} />
            <Box margin={{top: "medium"}}>
              <GrommetButton label={<Text color="secondary">View your data permission history</Text>} color="transparent" icon={<History size="medium" color="secondary" />}/>
            </Box>
          </Box>
        </Box>
      </Layer>
    </Box>
  );
};

SettingsModal.propTypes = {
};

export default SettingsModal;
