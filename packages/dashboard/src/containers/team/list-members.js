import React, {useEffect, useState} from 'react';
import {withRouter} from 'react-router-dom';
import {Box, Markdown} from 'grommet';
import {AddCircle} from 'grommet-icons';
import {ROLES} from '@datawallet/common/utils/admin-dashboard-roles';
import Content from '@datawallet/ui/components/dashboard/content';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import MemberRow from '@datawallet/ui/components/dashboard/team/member-row';
import Button from '@datawallet/ui/components/button';
import FormattedText from '@datawallet/ui/components/formatted-text';
import ConfirmModal from '@datawallet/ui/modals/confirm';
import Team from '../../state/team';

function ListMembersContainer({history: {push: redirect}}) {
  const {fetchTeam, members, fetching} = Team.useContainer();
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
          width: 'large',
          height: 'calc(100vh - 257px)',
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
          <Box>
            {members.map(({id, email, role, pending}) => (
              <MemberRow
                email={email}
                role={ROLES[role]}
                pending={pending}
                menuItems={
                  pending
                    ? [
                        {
                          id: 'revoke',
                          label: (
                            <FormattedText
                              id="team.list.member-revoke-btn"
                              defaultMessage="Revoke"
                            />
                          ),
                          // TODO: revoke invitation
                          callback: () => {},
                        },
                        {
                          id: 'resend',
                          label: (
                            <FormattedText
                              id="team.list.member-resend-btn"
                              defaultMessage="Resend"
                            />
                          ),
                          // TODO: resend invitation
                          callback: () => {},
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
                          // TODO: show modal remove member
                          callback: () => setRemovingUser({id, email, role}),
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
          onConfirm={() => {
            // TODO: delete user from org, or completely? then dismiss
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
