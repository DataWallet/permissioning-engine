import React, {useState} from 'react';
import {Button} from 'grommet';
import Container from '@datawallet/ui';
import PermissionDetailsModal from '@datawallet/ui/modals/permissioning-app/permission-details-modal';
import {storiesOf} from '@storybook/react';
import theme from '../../../utils/theme';

const txDetailsParams = {
  blockChainMessage: 'AddOptedOutUseCaseToUser',
  blockChainMessageParams: [
    {
      description: 'Direct Email Campaigns',
      name: 'useCaseId',
      value: '547deaf7-7620-4434-95b3-58675999c4b7',
    },
    {
      description: 'Your Blockchain ID',
      name: 'sender',
      value: 'cosmos1xrrz0ex7zsvqfg3twdjx9m3zjmk36fnqe4wpgu',
    },
  ],
  blockNumber: '5513415',
  date: '10:07 24/08/2019',
  transactionHash:
    '22140E794F78B853E29C810F7FE59260B610E845D0315E82F68162DCB8DD9C81',
};

const PermissionDetailsModalStory = () => {
  const [visible, setVisible] = useState(false);
  return (
    <Container boxBackground="light-1" theme={theme}>
      <Button label="click me!" onClick={() => setVisible(true)} />
      {visible && (
        <PermissionDetailsModal
          explorerUrl="https://example.org"
          onDismiss={() => setVisible(false)}
          {...txDetailsParams}
        />
      )}
    </Container>
  );
};
storiesOf('Modals/Permission details', module).add('Default', () => (
  <PermissionDetailsModalStory />
));
