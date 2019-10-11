import React from 'react';
import {Switch, Route} from 'react-router';
import ListMembers from './list-members';
import EditMember from './edit-member';
import InviteMember from './invite-member';

export default function TeamContainer() {
  return (
    <Switch>
      <Route exact path="/team" component={ListMembers} />
      <Route path="/team/new" component={EditMember} />
      <Route path="/team/edit/:id" component={InviteMember} />
    </Switch>
  );
}
