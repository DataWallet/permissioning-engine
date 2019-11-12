import {itemsDiff} from '../../src/utils/versions-diff';

describe('Versions - Items diff', () => {
  it('items diff should return no changes', () => {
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

    expect(diff.length).toEqual(0);
  });
  it('items diff should return deleted', () => {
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

    expect(diff.length).toEqual(1);
    expect(diff[0].type).toEqual('DELETE');
  });
  it('items diff should return added', () => {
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

    expect(diff.length).toEqual(1);
    expect(diff[0].type).toEqual('ADDED');
  });
  it('items diff should return edited', () => {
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

    expect(diff.length).toEqual(2);
    expect(diff[0].type).toEqual('EDIT');
    expect(diff[0].prevTitle).toEqual('name');
    expect(diff[0].title).toEqual('edited');

    const allDiffs = itemsDiff({
      prevItems,
      items: currentItems,
      prevDataDisplayOrder: ['id1', 'id2'],
      dataDisplayOrder: ['id2', 'id1'],
    });

    expect(allDiffs.length).toEqual(2);
    expect(allDiffs[0].type).toEqual('EDIT');
    expect(allDiffs[1].type).toEqual('EDIT');
  });
  it('items diff should return edited display order', () => {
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

    expect(diff.length).toEqual(2);
  });

  it('items diff should return all ops', () => {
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

    expect(diff.length).toEqual(3);
  });
  it('items diff should return only added , because no previous draft', () => {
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

    expect(diff.length).toEqual(2);
    expect(diff[0].type).toEqual('ADDED');
    expect(diff[1].type).toEqual('ADDED');
  });
});
