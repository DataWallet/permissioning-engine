import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router-dom';
import {Box, Markdown} from 'grommet';
import {AddCircle} from 'grommet-icons';
import {ROLES_ORDER} from '@datawallet/common/utils/admin-dashboard-roles';
import Content from '@datawallet/ui/components/dashboard/content';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import MemberRow from '@datawallet/ui/components/dashboard/team/member-row';
import Button from '@datawallet/ui/components/button';
import FormattedText from '@datawallet/ui/components/formatted-text';
import ConfirmModal from '@datawallet/ui/modals/confirm';
import Team from '../../state/team';
import User from '../../state/user';

function ListMembersContainer({history: {push: redirect}}) {
  const {user} = User.useContainer();
  const {
    fetchTeam,
    members,
    fetching,
    inviteMember,
    deleteMember,
  } = Team.useContainer();
  const [removingUser, setRemovingUser] = useState(null);

  useEffect(() => {
    if (!fetching && !members.length) {
      fetchTeam();
    }
  }, [fetchTeam, fetching, members.length]);

  return (
    <Content>
      <RoundedBox
        withShadow
        containerBorder={{flex: 'grow'}}
        contentBoxStyle={{
          width: 'xlarge',
          style: {minHeight: 'calc(100vh - 257px)'},
          pad: {top: 'small'},
        }}
        headerRender={() => (
          <Box
            justify="between"
            align="center"
            direction="row"
            pad={{vertical: '', left: 'large', right: 'medium'}}
          >
            <FormattedText
              weight={500}
              size="xxlarge"
              id="team.list.title"
              defaultMessage="Team"
            />
            <Button
              primary
              onClick={() => redirect('/team/new')}
              icon={<AddCircle color="light-1" />}
              reverseIcon
              label={
                <FormattedText
                  color="light-1"
                  id="team.list.invite-btn"
                  size="large"
                  defaultMessage="Invite Teammate"
                />
              }
            />
          </Box>
        )}
        render={() => (
          <Box flex={{shrink: 0}}>
            {members
              .sort((a, b) => ROLES_ORDER[a.role] - ROLES_ORDER[b.role])
              .map(({id, email, role, permissions, pending}) => (
                <MemberRow
                  email={email}
                  role={role}
                  hideMenu={role === 'owner' || id === user.id}
                  pending={pending}
                  menuItems={
                    pending
                      ? [
                          {
                            id: 'resend',
                            label: (
                              <FormattedText
                                id="team.list.member-resend-btn"
                                defaultMessage="Resend"
                              />
                            ),
                            callback: () => inviteMember({email, permissions}),
                          },
                          {
                            id: 'revoke',
                            label: (
                              <FormattedText
                                id="team.list.member-revoke-btn"
                                defaultMessage="Revoke"
                              />
                            ),
                            callback: () =>
                              setRemovingUser({id, email, role, pending}),
                          },
                        ]
                      : [
                          {
                            id: 'edit',
                            label: (
                              <FormattedText
                                id="team.list.member-edit-btn"
                                defaultMessage="Edit"
                              />
                            ),
                            callback: () => redirect(`/team/edit/${id}`),
                          },
                          {
                            id: 'remove',
                            label: (
                              <FormattedText
                                id="team.list.member-remove-btn"
                                defaultMessage="Remove"
                              />
                            ),
                            disabled: id === user.id,
                            callback: () =>
                              setRemovingUser({id, email, role, pending}),
                          },
                        ]
                  }
                />
              ))}
          </Box>
        )}
      />
      {removingUser && (
        <ConfirmModal
          alert
          requiresDoubleConfirm
          confirmText="Remove them"
          cancelText="Keep them"
          onDismiss={() => setRemovingUser(null)}
          onConfirm={async () => {
            await deleteMember({id: removingUser.id});
            setRemovingUser(null);
          }}
          renderHeader={() => (
            <FormattedText
              size="xxlarge"
              weight="500"
              margin={{bottom: 'xsmall'}}
              id="member-removal-modal-header"
              defaultMessage="Danger zone!"
            />
          )}
          renderBody={() => (
            <FormattedText
              id="member-removal-modal-body"
              defaultMessage={`You're about to remove ${removingUser.email} from your organization.\n\n**This action cannot be reversed** and you will need to re-invite that person later if you change your mind.`}
              as={Markdown}
            />
          )}
        />
      )}
    </Content>
  );
}

export default withRouter(ListMembersContainer);
