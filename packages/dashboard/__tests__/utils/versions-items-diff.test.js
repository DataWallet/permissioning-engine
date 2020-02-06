import test from 'ava';

import {genericDiff} from '../../src/utils/versions-diff';
import {
  EDITED,
  ADDED,
  UNCHANGED,
  DELETED,
} from '@datawallet/constants/diff-types';

test('Versions - generic diff should return no changes', t => {
  const prevItems = [
    {
      id: 'id1',
      title: 'title',
      description: 'description',
    },
    {
      id: 'id2',
      title: 'title2',
      description: 'description2',
    },
  ];

  const currentItems = [
    {
      id: 'id1',
      title: 'title',
      description: 'description',
    },
    {
      id: 'id2',
      title: 'title2',
      description: 'description2',
    },
  ];

  const diff = genericDiff(currentItems, prevItems);

  t.is(diff.length, 0);
});
test('Versions - generic diff should return deleted', t => {
  const prevItems = [
    {
      id: 'id1',
      title: 'title',
      description: 'description',
    },
    {
      id: 'id2',
      title: 'title2',
      description: 'description2',
    },
  ];

  const currentItems = [
    {
      id: 'id1',
      title: 'title',
      description: 'description',
    },
  ];

  const diff = genericDiff(currentItems, prevItems);

  t.is(diff.length, 1);
  t.is(diff[0].type, DELETED);
});
test('Versions - generic diff should return added', t => {
  const prevItems = [
    {
      id: 'id1',
      title: 'title',
      description: 'description',
    },
  ];

  const currentItems = [
    {
      id: 'id1',
      title: 'title',
      description: 'description',
    },
    {
      id: 'id2',
      title: 'title2',
      description: 'description2',
    },
  ];

  const diff = genericDiff(currentItems, prevItems);

  t.is(diff.length, 1);
  t.is(diff[0].type, ADDED);
});
test('Versions - generic diff should return edited', t => {
  const prevItems = [
    {
      id: 'id1',
      title: 'title',
      description: 'description',
    },
    {
      id: 'id2',
      title: 'title2',
      description: 'description2',
    },
  ];

  const currentItems = [
    {
      id: 'id1',
      title: 'edited',
      description: 'description',
    },
    {
      id: 'id2',
      title: 'edited2',
      description: 'description2',
    },
  ];

  const diff = genericDiff(currentItems, prevItems);

  t.is(diff.length, 2);
  t.is(diff[0].type, EDITED);
  t.is(diff[0].title.previousData, 'title');
  t.is(diff[0].title.newData, 'edited');
  t.is(diff[0].displayOrderDiff.type, UNCHANGED);

  t.is(diff[0].type, EDITED);
  t.is(diff[1].type, EDITED);
});
test('Versions - generic diff should return edited display order', t => {
  const prevItems = [
    {
      id: 'id1',
      title: 'title',
      description: 'description',
    },
    {
      id: 'id2',
      title: 'title2',
      description: 'description2',
    },
  ];

  const currentItems = [
    {
      id: 'id2',
      title: 'title2',
      description: 'description2',
    },
    {
      id: 'id1',
      title: 'title',
      description: 'description',
    },
  ];

  const diff = genericDiff(currentItems, prevItems);

  t.is(diff.length, 2);
  t.is(diff[0].type, EDITED);
  t.is(diff[0].displayOrderDiff.type, EDITED);
  t.is(diff[0].displayOrderDiff.newData, 2);
  t.is(diff[0].displayOrderDiff.previousData, 1);
  t.is(diff[1].displayOrderDiff.newData, 1);
  t.is(diff[1].displayOrderDiff.previousData, 2);
  t.is(diff[0].title.type, UNCHANGED);
});

test('Versions - generic diff should return all ops', t => {
  const prevItems = [
    {
      id: 'id1',
      title: 'name',
      description: 'description',
    },
    {
      id: 'id2',
      title: 'name2',
      description: 'description2',
    },
  ];

  const currentItems = [
    {
      id: 'id1',
      title: 'edited',
      description: 'description',
    },
    {
      id: 'id3',
      title: 'name3',
      description: 'description3',
    },
  ];

  const diff = genericDiff(currentItems, prevItems);

  t.is(diff.length, 3);
});
test('Versions - generic diff should return only added , because no previous draft', t => {
  const currentItems = [
    {
      id: 'id1',
      title: 'name1',
      description: 'description',
    },
    {
      id: 'id3',
      title: 'name3',
      description: 'description3',
    },
  ];

  const diff = genericDiff(currentItems, []);

  t.is(diff.length, 2);
  t.is(diff[0].type, ADDED);
  t.is(diff[1].type, ADDED);
});
test('Versions - generc diff should return that nested props are changed', t => {
  const currentItems = [
    {
      id: 'id1',
      title: 'name1',
      description: 'description',
      businessCategories: [
        {id: 1, title: 'bc1', description: 'asdasd'},
        {id: 2, title: 'bc2', description: 'asdasd'},
      ],
    },
    {
      id: 'id3',
      title: 'name3',
      description: 'description3',
      businessCategories: [
        {id: 1, title: 'bc1', description: 'asdasd'},
        {id: 2, title: 'bc2', description: 'asdasd'},
        {id: 3, title: 'bc3', description: 'asdasd'},
      ],
    },
    {
      id: 'id2',
      title: 'name2',
      description: 'description2',
      businessCategories: [{id: 1, title: 'bc1', description: 'asdasd'}],
    },
    {
      id: 'id4',
      title: 'name4',
      description: 'description',
      businessCategories: [{id: 1, title: 'bcc4', description: 'asdasd'}],
    },
  ];

  const previousItems = [
    {
      id: 'id1',
      title: 'name1',
      description: 'description',
      businessCategories: [
        {id: 1, title: 'bc1', description: 'asdasd'},
        {id: 2, title: 'bc2', description: 'asdasd'},
      ],
    },
    {
      id: 'id3',
      title: 'name3',
      description: 'description3',
      businessCategories: [
        {id: 1, title: 'bc1', description: 'asdasd'},
        {id: 3, title: 'bcc3', description: 'asdasd'},
      ],
    },
    {
      id: 'id2',
      title: 'name2',
      description: 'description',
      businessCategories: [
        {id: 1, title: 'bc1', description: 'asdasd'},
        {id: 2, title: 'bc2', description: 'asdasd'},
      ],
    },
    {
      id: 'id4',
      title: 'namee4',
      description: 'description',
      businessCategories: [{id: 1, title: 'bc4', description: 'asdasd'}],
    },
  ];

  const diff = genericDiff(currentItems, previousItems);

  t.is(diff.length, 3);
  t.is(diff[0].type, EDITED);
  t.is(diff[0].businessCategories.newData.length, 3);
  t.is(diff[0].businessCategories.previousData.length, 2);
  t.is(diff[1].type, EDITED);
  t.is(diff[1].businessCategories.type, EDITED);
  t.is(diff[1].businessCategories.newData.length, 1);
  t.is(diff[1].businessCategories.previousData.length, 2);
  t.is(diff[1].businessCategories.newData[0].title, 'bc1');
  t.is(diff[2].businessCategories.previousData[0].title, 'bc4');
  t.is(diff[2].businessCategories.newData[0].title, 'bcc4');
});
