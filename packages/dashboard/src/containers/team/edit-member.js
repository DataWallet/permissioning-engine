import React, {useState, useEffect} from 'react';
import {useHistory, useParams, Redirect} from 'react-router-dom';
import * as R from 'ramda';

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
import User from '../../state/user';
import Notification from '../../state/notifications';

const StyledLink = styled.span`
  color: ${props => props.theme.global.colors['dark-2']};
  text-decoration: underline;
  cursor: pointer;
`;

export default function EditMemberContainer() {
  const {push: redirect} = useHistory();
  const {userId} = useParams();
  const {
    members,
    fetchTeam,
    fetching,
    setPermissions: editMemberPermissions,
  } = Team.useContainer();
  const {user} = User.useContainer();
  const {notify} = Notification.useContainer();
  useEffect(() => {
    if (members.length === 0 && !fetching) {
      fetchTeam();
    }
  }, [fetchTeam, fetching, members.length]);

  const member = members.find(x => x.id === userId) || {};
  const {email} = member;
  const [role, setRole] = useState(member.role);
  const [permissions, setPermissions] = useState(member.permissions || []);
  const [hint, setHint] = useState(null);
  const [showTeamInfoModal, setShowTeamInfoModal] = useState(false);

  useEffect(() => {
    if (role && role !== 'custom') {
      setPermissions(ROLE_PERMISSIONS[role]);
    } else if (member.role && !role) {
      setRole(member.role);
    } else {
      setHint(null);
    }
    if (role === 'custom' && permissions.length) {
      const roleName = getRoleName(permissions);
      if (roleName !== 'custom') {
        setHint(roleName);
      }
    }
  }, [role, member.role, permissions]);

  if (members.length === 0) {
    return null;
  }

  if (user.id === userId || !Object.keys(member).length) {
    return <Redirect to="/team" />;
  }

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
                id="team-edit.title"
                defaultMessage="Edit role of a teammate"
                color="dark-1"
              />
              <Button
                onClick={() => {
                  editMemberPermissions({id: userId, permissions})
                    .then(() => {
                      notify({
                        message:
                          ROLE_NAMES[role] !== 'Custom'
                            ? `${email} is now a ${ROLE_NAMES[role]}`
                            : `${email} now has a ${ROLE_NAMES[role]} role.`,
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
                disabled={
                  !permissions.length ||
                  R.equals(permissions, member.permissions)
                }
                primary
                label={
                  <FormattedText
                    id="team-edit.btn"
                    defaultMessage="Save"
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
                  disabled
                />
              </Box>
            </Box>
            <Box pad={{horizontal: 'large', vertical: 'medium'}}>
              <Box pad={{vertical: 'small'}}>
                <FormattedText
                  weight={500}
                  id="team-edit.role"
                  defaultMessage="Role"
                  color="dark-1"
                />
                <Box direction="row" gap="xsmall">
                  <FormattedText
                    id="team-edit.role-info"
                    defaultMessage="You can find out more about access"
                    color="dark-2"
                    as={Markdown}
                  />
                  <StyledLink onClick={() => setShowTeamInfoModal(true)}>
                    <FormattedText
                      id="team-edit.role-info-link"
                      defaultMessage="privileges here"
                      color="dark-2"
                    />
                  </StyledLink>
                </Box>
              </Box>
              <AutoComplete
                isMulti={false}
                options={Object.keys(ROLE_NAMES)
                  .filter(x => x !== 'owner')
                  .map(key => ({
                    value: key,
                    label: ROLE_NAMES[key],
                  }))}
                value={{value: role, label: ROLE_NAMES[role]}}
                onChange={({value}) => setRole(value)}
              />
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
                  {hint && (
                    <Box pad={{top: 'medium'}}>
                      <FormattedText
                        id="team-edit.hint"
                        defaultMessage="This combination of roles is available as {roleName}"
                        values={{roleName: ROLE_NAMES[hint]}}
                        color="primary"
                      />
                    </Box>
                  )}
                </Box>
              )}
            </Box>
          </Box>
        )}
      />
    </Content>
  );
}
