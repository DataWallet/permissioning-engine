import React, {useState, useEffect} from 'react';
import {useHistory} from 'react-router-dom';
import isEmail from 'validator/lib/isEmail';
import styled from 'styled-components';
import {Box, CheckBox, Text, Markdown} from 'grommet';
import Content from '@datawallet/ui/components/dashboard/content';
import Back from '@datawallet/ui/components/back';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import {
  ROLE_NAMES,
  PERMISSIONS,
  ROLE_PERMISSIONS,
  getRoleName,
} from '@datawallet/common/utils/admin-dashboard-roles';
import Button from '@datawallet/ui/components/button';
import FormattedText from '@datawallet/ui/components/formatted-text';
import FormField from '@datawallet/ui/components/form-field';
import AutoComplete from '@datawallet/ui/components/select';
import TeamInfoModal from '@datawallet/ui/modals/dashboard/team-info';
import Team from '../../state/team';
import Notification from '../../state/notifications';

const StyledLink = styled.span`
  color: ${props => props.theme.global.colors['dark-2']};
  text-decoration: underline;
  cursor: pointer;
`;

const DEFAULT_PERMISSIONS = ROLE_PERMISSIONS.admin;
const DEFAULT_ROLE = getRoleName(DEFAULT_PERMISSIONS);

export default function InviteMemberContainer() {
  const {push: redirect} = useHistory();
  const {inviteMember} = Team.useContainer();
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState(null);
  const [role, setRole] = useState(DEFAULT_ROLE);
  const [permissions, setPermissions] = useState(DEFAULT_PERMISSIONS);
  const {notify} = Notification.useContainer();
  const [showTeamInfoModal, setShowTeamInfoModal] = useState(false);

  useEffect(() => {
    if (role !== 'custom') {
      setPermissions(ROLE_PERMISSIONS[role]);
    } else {
      setPermissions([]);
    }
  }, [role]);

  useEffect(() => {
    if (email && !isEmail(email)) {
      setEmailError('Invalid email address');
    } else {
      setEmailError(null);
    }
  }, [email]);

  return (
    <Content>
      <Back url="/team" />
      <TeamInfoModal
        isOpen={showTeamInfoModal}
        onDismiss={() => setShowTeamInfoModal(false)}
      />
      <RoundedBox
        render={() => (
          <Box width="large">
            <Box
              direction="row"
              justify="between"
              pad={{horizontal: 'large', top: 'large', bottom: 'medium'}}
            >
              <FormattedText
                weight={500}
                size="xxlarge"
                id="team-new.title"
                defaultMessage="Invite a new teammate"
                color="dark-1"
              />
              <Button
                disabled={emailError || !email || !permissions.length}
                onClick={() => {
                  inviteMember({email, permissions})
                    .then(() => {
                      notify({
                        message: 'Invitation sent successfully',
                        type: 'SUCCESS',
                      });
                      redirect('/team');
                    })
                    .catch(e =>
                      notify({
                        message: e.message,
                        type: 'ALERT',
                      }),
                    );
                }}
                primary
                label={
                  <FormattedText
                    id="team-new.btn"
                    defaultMessage="Send invite"
                    color="light-1"
                  />
                }
              />
            </Box>
            <Box>
              <Box pad={{horizontal: 'large', vertical: 'medium'}}>
                <FormField
                  placeholder="Email"
                  value={email}
                  name="description"
                  onChange={event => setEmail(event.target.value)}
                  error={emailError}
                />
              </Box>
            </Box>
            <Box pad={{horizontal: 'large', vertical: 'medium'}}>
              <Box pad={{vertical: 'small'}}>
                <FormattedText
                  weight={500}
                  id="team-new.role"
                  defaultMessage="Role"
                  color="dark-1"
                />
                <Box direction="row" gap="xsmall">
                  <FormattedText
                    id="team-new.role-info"
                    defaultMessage="You can find out more about access"
                    color="dark-2"
                    as={Markdown}
                  />
                  <StyledLink onClick={() => setShowTeamInfoModal(true)}>
                    <FormattedText
                      id="team-new.role-info-link"
                      defaultMessage="privileges here"
                      color="dark-2"
                    />
                  </StyledLink>
                </Box>
              </Box>
              <AutoComplete
                isMulti={false}
                isDisabled // TODO: remove this when roles actually work
                options={Object.keys(ROLE_NAMES)
                  .filter(x => x !== 'owner')
                  .map(key => ({
                    value: key,
                    label: ROLE_NAMES[key],
                  }))}
                value={{value: role, label: ROLE_NAMES[role]}}
                onChange={({value}) => setRole(value)}
              />
              <Box pad={{top: 'small'}}>
                <FormattedText
                  id="team-new.role-disclaimer"
                  defaultMessage="More granular roles coming in the future."
                  color="dark-2"
                  as={Markdown}
                />
              </Box>
              {role === 'custom' && (
                <Box gap="medium" pad={{vertical: 'medium'}}>
                  {Object.keys(PERMISSIONS)
                    .filter(p => !p.startsWith('admin'))
                    .map(key => (
                      <Box
                        key={key}
                        direction="row"
                        gap="medium"
                        style={{cursor: 'pointer'}}
                        onClick={() =>
                          setPermissions(oldPermissions => {
                            if (oldPermissions.includes(key)) {
                              return oldPermissions.filter(x => x !== key);
                            }
                            return oldPermissions.concat([key]);
                          })
                        }
                      >
                        <CheckBox checked={permissions.includes(key)} />
                        <Text>{PERMISSIONS[key]}</Text>
                      </Box>
                    ))}
                </Box>
              )}
            </Box>
          </Box>
        )}
      />
    </Content>
  );
}
