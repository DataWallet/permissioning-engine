import React, {useState} from 'react';
import {Button} from 'grommet';
import Container from '@datawallet/ui/components/container';
import TxDetailsModal from '@datawallet/ui/modals/permissioning-app/tx-details-modal';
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
  date: new Date(0 + new Date(0).getTimezoneOffset() * 60 * 1000),
  transactionHash:
    '22140E794F78B853E29C810F7FE59260B610E845D0315E82F68162DCB8DD9C81',
};

const txDetailsParamsLong = {
  ...txDetailsParams,
  blockChainMessageParams: [
    {
      ...txDetailsParams.blockChainMessageParams[0],
      description: 'A description a tiny bit longer than usual',
    },
    {
      ...txDetailsParams.blockChainMessageParams[1],
      description:
        'A description waaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaay longer than usual',
    },
  ],
};

const TxDetailsModalStory = () => {
  const [visible, setVisible] = useState(false);
  return (
    <Container boxBackground="light-1" theme={theme}>
      <Button label="click me!" onClick={() => setVisible(true)} />
      {visible && (
        <TxDetailsModal
          explorerUrl="https://example.org"
          onDismiss={() => setVisible(false)}
          {...txDetailsParams}
        />
      )}
    </Container>
  );
};
storiesOf('Modals/Tx Details', module)
  .add('Default', () => (
    <Container boxBackground="light-1" theme={theme}>
      <TxDetailsModal
        onDismiss={() => {}}
        explorerUrl="https://example.org"
        {...txDetailsParams}
      />
    </Container>
  ))
  .add('With Long Strings', () => (
    <Container boxBackground="light-1" theme={theme}>
      <TxDetailsModal
        onDismiss={() => {}}
        explorerUrl="https://example.org"
        {...txDetailsParamsLong}
      />
    </Container>
  ))
  .add('Toggleable', () => <TxDetailsModalStory />);
