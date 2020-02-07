import test from 'ava';

import {genericDiff} from '../../src/utils/versions-diff';
import {
  EDITED,
  ADDED,
  UNCHANGED,
  DELETED,
} from '@datawallet/constants/diff-types';

test(' Versions - Use case diff should return only added , because no previous draft', t => {
  const prevUseCases = [];

  const currentUseCases = [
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

  const diff = genericDiff(currentUseCases, prevUseCases);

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

  const currentUseCases = [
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

  const diff = genericDiff(currentUseCases, prevUseCases);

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

  const currentUseCases = [
    {
      id: 'id1',
      title: 'edited1',
      longDescription: 'longlong',
      shortDescription: 'shortshort',
      dataPointGroups: [{id: 'id1', title: 'dpg1', description: 'dpg'}],
      useCaseCategoryId: 'id3',
    },
    {
      id: 'id2',
      title: 'name',
      longDescription: 'longlonglonglonglonglonglonglonglonglonglong',
      shortDescription: 'short',
      dataPointGroups: [{id: 'id2', title: 'dpg2', description: 'dpg'}],
      useCaseCategoryId: 'id3',
    },
    {
      id: 'id4',
      title: 'name4',
      longDescription: 'long',
      shortDescription: 'shorty',
      dataPointGroups: [],
      useCaseCategoryId: 'id3',
    },
  ];

  const diff = genericDiff(currentUseCases, prevUseCases);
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

  const currentUseCases = [
    {
      id: 'id2',
      title: 'name',
      longDescription: 'longlonglonglonglonglonglonglonglonglonglong',
      shortDescription: 'short',
      dataPointGroups: [],
      useCaseCategoryId: 'id3',
    },
    {
      id: 'id1',
      title: 'name',
      longDescription: 'longlonglonglonglonglonglonglonglonglonglong',
      shortDescription: 'short',
      dataPointGroups: [],
      useCaseCategoryId: 'id3',
    },
  ];

  const diff = genericDiff(currentUseCases, prevUseCases);

  t.is(diff.length, 2);
  t.is(diff[0].displayOrderDiff.newData, 2);
  t.is(diff[0].displayOrderDiff.previousData, 1);
  t.is(diff[1].displayOrderDiff.newData, 1);
  t.is(diff[1].displayOrderDiff.previousData, 2);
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

  const currentUseCases = [
    {
      id: 'id1',
      title: 'edited1',
      longDescription: 'longlong',
      shortDescription: 'shortshort',
      dataPointGroups: [{id: 'id1', title: 'dpg1', description: 'dpg'}],
      useCaseCategoryId: 'id3',
      useCaseCategoryId: 'id3',
    },
    {
      id: 'id2',
      title: 'name',
      longDescription: 'longlonglongl',
      shortDescription: 'short',
      dataPointGroups: [],
      useCaseCategoryId: 'id3',
      useCaseCategoryId: 'id3',
    },
  ];

  const diff = genericDiff(currentUseCases, prevUseCases);

  t.is(diff.length, 2);
  t.is(diff[0].dataPointGroups.previousData.length, 0);
  t.is(diff[0].dataPointGroups.newData.length, 1);
  t.is(diff[0].dataPointGroups.type, EDITED);
  t.is(diff[0].title.previousData, 'name');
  t.is(diff[0].title.newData, 'edited1');
  t.is(diff[0].longDescription.type, EDITED);
  t.is(diff[0].shortDescription.type, EDITED);
  t.is(diff[1].shortDescription.type, UNCHANGED);
  t.is(diff[1].dataPointGroups.type, UNCHANGED);
});
