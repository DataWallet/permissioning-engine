import test from 'ava';
import {diffDraft} from '../../../lib/message-handlers/new-published-draft';

test('diffDraft', t => {
  const current = [1, 2, 3].map(id => ({id}));
  const draft = [2, 3, 4].map(id => ({id}));

  const diffed = diffDraft(current, draft);

  t.deepEqual(diffed, {
    toCreate: [{id: 4}],
    toUpdate: [{id: 2}, {id: 3}],
    toDelete: [{id: 1}],
  });
});
