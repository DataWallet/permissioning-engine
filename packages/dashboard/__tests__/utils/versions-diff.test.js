import {useCaseDiff, itemsDiff} from '../../src/utils/versions-diff';

describe('Versions diff', () => {
  it('Use case diff should return only added , because no previous draft', () => {
    const prevUseCases = [];

    const currentUseCases = {
      id1: {
        id: 'id1',
        title: 'name',
        longDescription: 'longlonglonglonglonglonglonglonglonglonglong',
        shortDescription: 'short',
        dataPointGroups: [],
        useCaseCategoryId: 'id3',
      },
      id2: {
        id: 'id2',
        title: 'name',
        longDescription: 'longlonglonglonglonglonglonglonglonglonglong',
        shortDescription: 'short',
        dataPointGroups: [],
        useCaseCategoryId: 'id3',
      },
    };

    const diff = useCaseDiff({
      prevUseCases,
      useCases: currentUseCases,
      prevUseCaseCategories: [],
      useCaseCategories: {
        id3: {id: 'id3', title: 'dsf', useCasesDisplayOrder: ['id1', 'id2']},
      },
    });

    expect(diff.length).toEqual(2);
    expect(diff[0].type).toEqual('ADDED');
    expect(diff[1].type).toEqual('ADDED');
  });
  it('Use case diff should return no changes', () => {
    const prevUseCases = [
      {
        id: 'id1',
        title: 'name',
        longDescription: 'longlonglonglonglonglonglonglonglonglonglong',
        shortDescription: 'short',
        dataPointGroups: [],
        useCaseCategoryId: 'id3',
      },
      {
        id: 'id2',
        title: 'name',
        longDescription: 'longlonglonglonglonglonglonglonglonglonglong',
        shortDescription: 'short',
        dataPointGroups: [],
        useCaseCategoryId: 'id3',
      },
    ];

    const currentUseCases = {
      id1: {
        id: 'id1',
        title: 'name',
        longDescription: 'longlonglonglonglonglonglonglonglonglonglong',
        shortDescription: 'short',
        dataPointGroups: [],
        useCaseCategoryId: 'id3',
      },
      id2: {
        id: 'id2',
        title: 'name',
        longDescription: 'longlonglonglonglonglonglonglonglonglonglong',
        shortDescription: 'short',
        dataPointGroups: [],
        useCaseCategoryId: 'id3',
      },
    };

    const diff = useCaseDiff({
      prevUseCases,
      useCases: currentUseCases,
      prevUseCaseCategories: [
        {id: 'id3', title: 'dsf', useCasesDisplayOrder: ['id1', 'id2']},
      ],
      useCaseCategories: {
        id3: {id: 'id3', title: 'dsf', useCasesDisplayOrder: ['id1', 'id2']},
      },
    });

    expect(diff.length).toEqual(0);
  });
  it('Use case diff should return all ops', () => {
    const prevUseCases = [
      {
        id: 'id1',
        title: 'name',
        longDescription: 'longlonglonglonglonglonglonglonglonglonglong',
        shortDescription: 'short',
        dataPointGroups: [],
        useCaseCategoryId: 'id3',
      },
      {
        id: 'id2',
        title: 'name2',
        longDescription: 'longlonglonglonglon',
        shortDescription: 'short2',
        dataPointGroups: [{id: 'id1', title: 'dpg1', description: 'dpg'}],
        useCaseCategoryId: 'id3',
      },
      {
        id: 'id3',
        title: 'name3',
        longDescription: 'longlonglonglonglonglonglonglonglo',
        shortDescription: 'short3',
        dataPointGroups: [],
        useCaseCategoryId: 'id3',
      },
    ];

    const currentUseCases = {
      id1: {
        id: 'id1',
        title: 'edited1',
        longDescription: 'longlong',
        shortDescription: 'shortshort',
        dataPointGroups: [{id: 'id1', title: 'dpg1', description: 'dpg'}],
        useCaseCategoryId: 'id3',
      },
      id2: {
        id: 'id2',
        title: 'name',
        longDescription: 'longlonglonglonglonglonglonglonglonglonglong',
        shortDescription: 'short',
        dataPointGroups: [{id: 'id2', title: 'dpg2', description: 'dpg'}],
        useCaseCategoryId: 'id3',
      },
      id4: {
        id: 'id4',
        title: 'name4',
        longDescription: 'long',
        shortDescription: 'shorty',
        dataPointGroups: [],
        useCaseCategoryId: 'id3',
      },
    };

    const diff = useCaseDiff({
      prevUseCases,
      useCases: currentUseCases,
      prevUseCaseCategories: [
        {id: 'id3', title: 'dsf', useCasesDisplayOrder: ['id1', 'id2', 'id3']},
      ],
      useCaseCategories: {
        id3: {id: 'id3', title: 'dsf', useCasesDisplayOrder: ['id1', 'id2']},
      },
    });
    expect(diff.length).toEqual(4);
  });
  it('Use case diff should return edited changes for display order', () => {
    const prevUseCases = [
      {
        id: 'id1',
        title: 'name',
        longDescription: 'longlonglonglonglonglonglonglonglonglonglong',
        shortDescription: 'short',
        dataPointGroups: [],
        useCaseCategoryId: 'id3',
      },
      {
        id: 'id2',
        title: 'name',
        longDescription: 'longlonglonglonglonglonglonglonglonglonglong',
        shortDescription: 'short',
        dataPointGroups: [],
        useCaseCategoryId: 'id3',
      },
    ];

    const currentUseCases = {
      id1: {
        id: 'id1',
        title: 'name',
        longDescription: 'longlonglonglonglonglonglonglonglonglonglong',
        shortDescription: 'short',
        dataPointGroups: [],
        useCaseCategoryId: 'id3',
      },
      id2: {
        id: 'id2',
        title: 'name',
        longDescription: 'longlonglonglonglonglonglonglonglonglonglong',
        shortDescription: 'short',
        dataPointGroups: [],
        useCaseCategoryId: 'id3',
      },
    };

    const diff = useCaseDiff({
      prevUseCases,
      useCases: currentUseCases,
      prevUseCaseCategories: [
        {id: 'id3', title: 'dsf', useCasesDisplayOrder: ['id1', 'id2']},
      ],
      useCaseCategories: {
        id3: {id: 'id3', title: 'dsf', useCasesDisplayOrder: ['id2', 'id1']},
      },
    });

    expect(diff.length).toEqual(2);
    expect(diff[0].displayOrderIndex[0]).toEqual(1);
    expect(diff[0].displayOrderIndex[1]).toEqual(2);
    expect(diff[1].displayOrderIndex[0]).toEqual(2);
    expect(diff[1].displayOrderIndex[1]).toEqual(1);
  });
  it('Use case diff should return edited', () => {
    const prevUseCases = [
      {
        id: 'id1',
        title: 'name',
        longDescription: 'longlonglonglonglonglonglonglonglonglonglong',
        shortDescription: 'short',
        useCaseCategoryId: 'id3',
        dataPointGroups: [],
        useCaseCategoryId: 'id3',
      },
      {
        id: 'id2',
        title: 'name',
        longDescription: 'longlonglonglonglonglonglonglonglonglonglong',
        shortDescription: 'short',
        dataPointGroups: [],
        useCaseCategoryId: 'id3',
        useCaseCategoryId: 'id3',
      },
    ];

    const currentUseCases = {
      id1: {
        id: 'id1',
        title: 'edited1',
        longDescription: 'longlong',
        shortDescription: 'shortshort',
        dataPointGroups: [{id: 'id1', title: 'dpg1', description: 'dpg'}],
        useCaseCategoryId: 'id3',
        useCaseCategoryId: 'id3',
      },
      id2: {
        id: 'id2',
        title: 'name',
        longDescription: 'longlonglonglonglonglonglonglonglonglonglong',
        shortDescription: 'short',
        dataPointGroups: [],
        useCaseCategoryId: 'id3',
        useCaseCategoryId: 'id3',
      },
    };

    const diff = useCaseDiff({
      prevUseCases,
      useCases: currentUseCases,
      prevUseCaseCategories: [
        {id: 'id3', title: 'dsf', useCasesDisplayOrder: ['id1', 'id2']},
      ],
      useCaseCategories: {
        id3: {id: 'id3', title: 'dsf', useCasesDisplayOrder: ['id1', 'id2']},
      },
    });

    expect(diff.length).toEqual(1);
    expect(diff[0].original.dataPointGroups.length).toEqual(0);
    expect(diff[0].edit.dataPointGroups.length).toEqual(1);
    expect(diff[0].original.title).toEqual('name');
    expect(diff[0].edit.title).toEqual('edited1');
  });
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
