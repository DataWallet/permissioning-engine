import test from 'ava';
import {addSenderToMessages} from '../../../lib/message-handlers/new-published-draft';

test('addSenderToMessages', t => {
  const msgsIn = [
    {
      type: 't1',
      value: {
        prop: 'p1',
        sender: undefined,
      },
    },
    {
      type: 't2',
      value: {
        prop: 'p2',
        sender: undefined,
      },
    },
    {
      type: 't3',
      value: {
        prop: 'p3',
        sender: undefined,
      },
    },
  ];

  const sender = 'me';

  const msgsOut = addSenderToMessages(msgsIn, sender);

  t.deepEqual(msgsOut, [
    {
      type: 't1',
      value: {
        prop: 'p1',
        sender,
      },
    },
    {
      type: 't2',
      value: {
        prop: 'p2',
        sender,
      },
    },
    {
      type: 't3',
      value: {
        prop: 'p3',
        sender,
      },
    },
  ]);
});
