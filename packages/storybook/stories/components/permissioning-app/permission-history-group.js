import React from 'react';
import Container from '@datawallet/ui';
import PermissionHistoryGroup from '@datawallet/ui/components/permissioning-app/permission-history-group';
import {storiesOf} from '@storybook/react';

storiesOf('Components/Permissioning App', module)
  .add('Permission Group', () => (
    <Container boxBackground="light-1">
      <PermissionHistoryGroup
        history={[
          {name: 'Email', selected: false},
          {name: 'Phone', selected: false},
          {name: 'Location', selected: true},
        ]}
        changeDate="04/06/2019, 16:08:30"
      />
    </Container>
  ))
  .add('Permission Group', () => (
    <Container boxBackground="light-1">
      <PermissionHistoryGroup
        history={[
          {name: 'Email', selected: true},
          {name: 'Phone', selected: true},
          {name: 'Location', selected: false},
        ]}
        changeDate="04/06/2019, 16:08:30"
      />
      <PermissionHistoryGroup
        history={[
          {name: 'Email', selected: false},
          {name: 'Phone', selected: false},
          {name: 'Location', selected: true},
        ]}
        changeDate="04/06/2019, 16:08:30"
      />
      <PermissionHistoryGroup
        history={[
          {name: 'Email', selected: true},
          {name: 'Phone', selected: false},
          {name: 'Location', selected: true},
        ]}
        changeDate="04/06/2019, 16:08:30"
      />
    </Container>
  ));
