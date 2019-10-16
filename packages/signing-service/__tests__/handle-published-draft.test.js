import test from 'ava';
import {
  addDataPointGroupsFromDiff,
  diff,
  updateDataPointGroupsFromDiff,
  addUseCasesFromDiff,
  updateUseCasesFromDiff,
  setUseCaseDataPointGroupsFromDraft,
} from '../lib/message-handlers/new-published-draft';

const toIds = i => ({id: i});

test('diff', t => {
  const current = [1, 2].map(toIds);
  const draft = [2, 3].map(toIds);

  const {update, create, del} = diff(draft, current);

  t.deepEqual(update, [2]);
  t.deepEqual(create, [3]);
  t.deepEqual(del, [1]);
});

const DATA_POINTS_DRAFT = [
  {
    id: 1,
    title: 'title 1',
    description: 'description 1',
  },
  {
    id: 2,
    title: 'title 2',
    description: 'description 2',
  },
  {
    id: 3,
    title: 'title 3',
    description: 'description 3',
  },
];

const USE_CASES_DRAFT = [
  {
    id: '1',
    title: 'title 1',
    shortDescription: 'sd 1',
    longDescription: 'ld 1',
    warningMessage: 'warning 1',
    defaultSetting: false,
    dataPointGroups: [
      {
        id: '11',
      },
      {
        id: '22',
      },
    ],
  },
  {
    id: '2',
    title: 'title 2',
    shortDescription: 'sd 2',
    longDescription: 'ld 2',
    warningMessage: 'warning 2',
    defaultSetting: true,
    dataPointGroups: [
      {
        id: '33',
      },
      {
        id: '44',
      },
    ],
  },
  {
    id: '3',
    title: 'title 3',
    shortDescription: 'sd 3',
    longDescription: 'ld 3',
    warningMessage: 'warning 3',
    defaultSetting: false,
    dataPointGroups: [
      {
        id: '11',
      },
      {
        id: '55',
      },
    ],
  },
];

test('addDataPointGroupsFromDiff', t => {
  const create = [1, 2];

  const created = addDataPointGroupsFromDiff(DATA_POINTS_DRAFT, create);

  t.deepEqual(created, [
    {
      type: 'permissions/AddDataPointGroup',
      value: {
        dataPointGroup: {
          id: 1,
          name: 'title 1',
          description: 'description 1',
        },
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroup',
      value: {
        dataPointGroup: {
          id: 2,
          name: 'title 2',
          description: 'description 2',
        },
        sender: undefined,
      },
    },
  ]);
});

test('updateDataPointGroupsFromDiff', t => {
  const update = [1, 2];

  const updated = updateDataPointGroupsFromDiff(DATA_POINTS_DRAFT, update);

  t.deepEqual(updated, [
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {
        dataPointGroup: {
          id: 1,
          name: 'title 1',
          description: 'description 1',
        },
        sender: undefined,
      },
    },
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {
        dataPointGroup: {
          id: 2,
          name: 'title 2',
          description: 'description 2',
        },
        sender: undefined,
      },
    },
  ]);
});

test('addUseCasesFromDiff', t => {
  const create = ['1', '2'];

  const created = addUseCasesFromDiff(USE_CASES_DRAFT, create);

  t.deepEqual(created, [
    {
      type: 'permissions/AddUseCase',
      value: {
        useCase: {
          id: '1',
          name: 'title 1',
          shortDescription: 'sd 1',
          longDescription: 'ld 1',
          required: true,
          warning: 'warning 1',
          optInByDefault: false,
        },
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddUseCase',
      value: {
        useCase: {
          id: '2',
          name: 'title 2',
          shortDescription: 'sd 2',
          longDescription: 'ld 2',
          required: true,
          warning: 'warning 2',
          optInByDefault: true,
        },
        sender: undefined,
      },
    },
  ]);
});

test('updateUseCasesFromDiff', t => {
  const update = ['1', '2'];

  const updated = updateUseCasesFromDiff(USE_CASES_DRAFT, update);

  t.deepEqual(updated, [
    {
      type: 'permissions/UpdateUseCase',
      value: {
        useCase: {
          id: '1',
          name: 'title 1',
          shortDescription: 'sd 1',
          longDescription: 'ld 1',
          required: true,
          warning: 'warning 1',
          optInByDefault: false,
        },
        sender: undefined,
      },
    },
    {
      type: 'permissions/UpdateUseCase',
      value: {
        useCase: {
          id: '2',
          name: 'title 2',
          shortDescription: 'sd 2',
          longDescription: 'ld 2',
          required: true,
          warning: 'warning 2',
          optInByDefault: true,
        },
        sender: undefined,
      },
    },
  ]);
});

test('setUseCaseDataPointGroupsFromDraft', t => {
  const msgs = setUseCaseDataPointGroupsFromDraft(USE_CASES_DRAFT);

  t.deepEqual(msgs, [
    {
      type: 'permissions/SetDataPointGroupsInUseCase',
      value: {
        useCaseId: '1',
        dataPointGroupIds: ['11', '22'],
        sender: undefined,
      },
    },
    {
      type: 'permissions/SetDataPointGroupsInUseCase',
      value: {
        useCaseId: '2',
        dataPointGroupIds: ['33', '44'],
        sender: undefined,
      },
    },
    {
      type: 'permissions/SetDataPointGroupsInUseCase',
      value: {
        useCaseId: '3',
        dataPointGroupIds: ['11', '55'],
        sender: undefined,
      },
    },
  ]);
});
