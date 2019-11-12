import {useCaseDiff, itemsDiff} from '../../src/utils/versions-diff';

describe('Versions - Use case diff', () => {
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
});
