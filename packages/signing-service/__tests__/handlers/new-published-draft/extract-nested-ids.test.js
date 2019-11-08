import test from 'ava';
import {extractNestedIds} from '../../../lib/handlers/new-published-draft';

test('extractNestedIds', t => {
  const data = {
    something: 'discarded',
    nestedThing: [
      {
        id: 1,
      },
      {
        id: 2,
      },
      {
        id: 3,
      },
    ],
  };

  t.deepEqual(extractNestedIds(['nestedThing'], data), [1, 2, 3]);
});
