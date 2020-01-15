import test from 'ava';

import {useCaseDiff, itemsDiff} from '../../src/utils/versions-diff';

test(' Versions - Use case diff should return only added , because no previous draft', t => {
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

  t.is(diff.length, 2);
  t.is(diff[0].type, 'ADDED');
  t.is(diff[1].type, 'ADDED');
});
test(' Versions - Use case diff should return no changes', t => {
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

  t.is(diff.length, 0);
});
test(' Versions - Use case diff should return all ops', t => {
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
  t.is(diff.length, 4);
});
test(' Versions - Use case diff should return edited changes for display order', t => {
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

  t.is(diff.length, 2);
  t.is(diff[0].displayOrderIndex[0], 1);
  t.is(diff[0].displayOrderIndex[1], 2);
  t.is(diff[1].displayOrderIndex[0], 2);
  t.is(diff[1].displayOrderIndex[1], 1);
});
test(' Versions - Use case diff should return edited', t => {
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

  t.is(diff.length, 1);
  t.is(diff[0].original.dataPointGroups.length, 0);
  t.is(diff[0].edit.dataPointGroups.length, 1);
  t.is(diff[0].original.title, 'name');
  t.is(diff[0].edit.title, 'edited1');
});
