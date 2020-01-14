import test from 'ava';

import {itemsDiff} from '../../src/utils/versions-diff';

test('Versions - items diff should return no changes', t => {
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

  const currentItems = {
    id1: {
      id: 'id1',
      title: 'name',
      description: 'description',
    },
    id2: {
      id: 'id2',
      title: 'name2',
      description: 'description2',
    },
  };

  const diff = itemsDiff({
    prevItems,
    items: currentItems,
    prevDataDisplayOrder: ['id1', 'id2'],
    dataDisplayOrder: ['id1', 'id2'],
  });

  t.is(diff.length, 0);
});
test('Versions - items diff should return deleted', t => {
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

  const currentItems = {
    id1: {
      id: 'id1',
      title: 'name',
      description: 'description',
    },
  };

  const diff = itemsDiff({
    prevItems,
    items: currentItems,
    prevDataDisplayOrder: ['id1', 'id2'],
    dataDisplayOrder: ['id1'],
  });

  t.is(diff.length, 1);
  t.is(diff[0].type, 'DELETE');
});
test('Versions - items diff should return added', t => {
  const prevItems = [
    {
      id: 'id1',
      title: 'name',
      description: 'description',
    },
  ];

  const currentItems = {
    id1: {
      id: 'id1',
      title: 'name',
      description: 'description',
    },
    id2: {
      id: 'id2',
      title: 'name2',
      description: 'description2',
    },
  };

  const diff = itemsDiff({
    prevItems,
    items: currentItems,
    prevDataDisplayOrder: ['id1'],
    dataDisplayOrder: ['id1', 'id2'],
  });

  t.is(diff.length, 1);
  t.is(diff[0].type, 'ADDED');
});
test('Versions - items diff should return edited', t => {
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

  const currentItems = {
    id1: {
      id: 'id1',
      title: 'edited',
      description: 'description',
    },
    id2: {
      id: 'id2',
      title: 'edited2',
      description: 'description2',
    },
  };

  const diff = itemsDiff({
    prevItems,
    items: currentItems,
    prevDataDisplayOrder: ['id1', 'id2'],
    dataDisplayOrder: ['id1', 'id2'],
  });

  t.is(diff.length, 2);
  t.is(diff[0].type, 'EDIT');
  t.is(diff[0].prevTitle, 'name');
  t.is(diff[0].title, 'edited');

  const allDiffs = itemsDiff({
    prevItems,
    items: currentItems,
    prevDataDisplayOrder: ['id1', 'id2'],
    dataDisplayOrder: ['id2', 'id1'],
  });

  t.is(allDiffs.length, 2);
  t.is(allDiffs[0].type, 'EDIT');
  t.is(allDiffs[1].type, 'EDIT');
});
test('Versions - items diff should return edited display order', t => {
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

  const currentItems = {
    id1: {
      id: 'id1',
      title: 'name',
      description: 'description',
    },
    id2: {
      id: 'id2',
      title: 'name2',
      description: 'description2',
    },
  };

  const diff = itemsDiff({
    prevItems,
    items: currentItems,
    prevDataDisplayOrder: ['id1', 'id2'],
    dataDisplayOrder: ['id2', 'id1'],
  });

  t.is(diff.length, 2);
});

test('Versions - items diff should return all ops', t => {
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

  const currentItems = {
    id1: {
      id: 'id1',
      title: 'edited',
      description: 'description',
    },
    id3: {
      id: 'id3',
      title: 'name3',
      description: 'description3',
    },
  };

  const diff = itemsDiff({
    prevItems,
    items: currentItems,
    prevDataDisplayOrder: ['id1', 'id2'],
    dataDisplayOrder: ['id3', 'id1'],
  });

  t.is(diff.length, 3);
});
test('Versions - items diff should return only added , because no previous draft', t => {
  const prevItems = [];

  const currentItems = {
    id1: {
      id: 'id1',
      title: 'name1',
      description: 'description',
    },
    id3: {
      id: 'id3',
      title: 'name3',
      description: 'description3',
    },
  };

  const diff = itemsDiff({
    prevItems,
    items: currentItems,
    prevDataDisplayOrder: [],
    dataDisplayOrder: ['id3', 'id1'],
  });

  t.is(diff.length, 2);
  t.is(diff[0].type, 'ADDED');
  t.is(diff[1].type, 'ADDED');
});
