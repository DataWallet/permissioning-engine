import React, {useEffect} from 'react';
import {withRouter} from 'react-router-dom';
import {Box} from 'grommet';
import {AddCircle} from 'grommet-icons';
import {ROLES} from '@datawallet/common/utils/admin-dashboard-roles';
import Content from '@datawallet/ui/components/dashboard/content';
import RoundedBox from '@datawallet/ui/components/rounded-box';
import MemberRow from '@datawallet/ui/components/dashboard/team/member-row';
import Button from '@datawallet/ui/components/button';
import FormattedText from '@datawallet/ui/components/formatted-text';
import Team from '../../state/team';

function ListMembersContainer({history: {push: redirect}}) {
  const {fetchTeam, members, fetching} = Team.useContainer();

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
              id="team.title"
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
                  id="team.invite-btn"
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
                              id="team.member-revoke-btn"
                              defaultMessage="Revoke"
                            />
                          ),
                          callback: () => {},
                        },
                        {
                          id: 'resend',
                          label: (
                            <FormattedText
                              id="member-resend-btn"
                              defaultMessage="Resend"
                            />
                          ),
                          callback: () => {},
                        },
                      ]
                    : [
                        {
                          id: 'edit',
                          label: (
                            <FormattedText
                              id="member-edit-btn"
                              defaultMessage="Edit"
                            />
                          ),
                          callback: () => redirect(`/team/edit/${id}`),
                        },
                        {
                          id: 'remove',
                          label: (
                            <FormattedText
                              id="member-remove-btn"
                              defaultMessage="Remove"
                            />
                          ),
                          callback: () => {},
                        },
                      ]
                }
              />
            ))}
          </Box>
        )}
      />
    </Content>
  );
}

export default withRouter(ListMembersContainer);
