import React from 'react';
import PropTypes from 'prop-types';
import {Box, Layer} from 'grommet';
import styled from 'styled-components';
import {Close} from 'grommet-icons';
import {
  PERMISSIONS,
  ROLE_PERMISSIONS,
  ROLES_ORDER,
  ROLE_NAMES,
  ROLES,
} from '@datawallet/common/utils/admin-dashboard-roles';
import Button from '../../components/button';
import FormattedText from '../../components/formatted-text';

const StyledLayer = styled(Layer)`
  border-radius: 18px;
  position: relative;
  max-width: 600px;
`;

function TeamInfoModal({isOpen, onDismiss}) {
  if (!isOpen) {
    return null;
  }

  return (
    <StyledLayer
      margin={{
        top: 'xlarge',
      }}
      onEsc={onDismiss}
      onClickOutside={onDismiss}
      position="top"
    >
      <Box direction="column" flex={{shrink: 0}}>
        <Button
          onClick={onDismiss}
          icon={<Close size="small" />}
          plain
          align="end"
        />
        <Box pad={{horizontal: 'large'}}>
          <FormattedText
            id="modal.title"
            defaultMessage="Team roles"
            size="xxlarge"
            weight={500}
            margin={{bottom: 'xsmall'}}
          />
        </Box>
      </Box>
      <Box
        pad="large"
        gap="medium"
        style={{maxHeight: '50vh'}}
        overflow="scroll"
      >
        {Object.keys(ROLE_NAMES)
          .sort((keyA, keyB) => ROLES_ORDER[keyA] - ROLES_ORDER[keyB])
          .filter(key => ![ROLES.owner, ROLES.custom].includes(key))
          .map(roleKey => {
            const roleName = ROLE_NAMES[roleKey];
            const permissions = ROLE_PERMISSIONS[roleKey];

            return (
              <Box key={roleKey} flex={{shrink: 0}}>
                <FormattedText
                  id={roleKey}
                  defaultMessage={roleName}
                  size="large"
                />
                <Box pad={{left: 'medium', top: 'small'}} gap="small">
                  {permissions.map(permissionKey => (
                    <Box key={permissionKey}>
                      <FormattedText
                        id={`${roleKey}.${permissionKey}`}
                        defaultMessage={`• ${PERMISSIONS[permissionKey]}`}
                      />
                    </Box>
                  ))}
                </Box>
              </Box>
            );
          })}
      </Box>
      <Box pad="medium">
        <Button
          label={
            <FormattedText id="dismiss-modal-button" defaultMessage="Close" />
          }
          reverseIcon
          onClick={onDismiss}
          pad="small"
          inverted
        />
      </Box>
    </StyledLayer>
  );
}

TeamInfoModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onDismiss: PropTypes.func.isRequired,
};

export default TeamInfoModal;
