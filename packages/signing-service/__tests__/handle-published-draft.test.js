import test from 'ava';
import {readFileSync} from 'fs';
import * as R from 'ramda';
import {
  parseCosmosUseCasesResponse,
  diffIds,
  useCaseMessagesFromDiff,
  createMessagesForUseCases,
  parseCosmosDataPointGroupsResponse,
  dataPointGroupMessagesFromDiff,
  createMessagesForDataPointGroups,
  useCasesToUseCaseIdsXDataPointGroupIds,
  addDataPointGroupToUseCaseMessagesForNewUseCases,
  addDataPointGroupToUseCaseMessagesForUpdatedUseCases,
  selectCurrentRecordsInDraft,
  createMessagesFromDraft,
  addSenderToMessages,
} from '../lib/message-handlers/new-published-draft';

const COSMOS_USE_CASES_RESPONSE = JSON.parse(
  readFileSync(`${__dirname}/cosmos-use-cases-response.json`),
);
const COSMOS_DATA_POINT_GROUPS_RESPONSE = JSON.parse(
  readFileSync(`${__dirname}/cosmos-data-point-groups-response.json`),
);

test('parseCosmosUseCasesResponse', t => {
  const expected = [
    {
      id: '1',
      name: 'Gps Coords',
      shortDescription: 'Desc1',
      longDescription: 'Long1',
      requiredMessage: 'required',
      warningMessage: 'warningMessage',
      optInByDefault: true,
      dataPointGroups: [
        {
          id: '1',
          name: 'GM ID account and vehicle information',
          description:
            'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
        },
        {
          id: '2',
          name: 'GM Onstar Services information',
          description:
            'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
        },
      ],
    },
    {
      id: '2',
      name: 'Abs Metrics',
      shortDescription: 'Desc1',
      longDescription: 'Long1',
      requiredMessage: 'false',
      warningMessage: '',
      optInByDefault: true,
      dataPointGroups: [
        {
          id: '1',
          name: 'GM ID account and vehicle information',
          description:
            'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
        },
        {
          id: '2',
          name: 'GM Onstar Services information',
          description:
            'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
        },
      ],
    },
    {
      id: '3',
      name: 'Gas Consumption',
      shortDescription: 'Desc1',
      longDescription: 'Long1',
      requiredMessage: 'false',
      warningMessage: '',
      optInByDefault: true,
      dataPointGroups: [
        {
          id: '2',
          name: 'GM Onstar Services information',
          description:
            'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
        },
      ],
    },
  ];

  const parsed = parseCosmosUseCasesResponse(COSMOS_USE_CASES_RESPONSE);

  t.deepEqual(parsed, expected);
});

test('diffIds', t => {
  const current = [1, 2, 3].map(id => ({id}));
  const draft = [2, 3, 4].map(id => ({id}));

  const diffed = diffIds(current, draft);

  t.deepEqual(diffed, {
    toCreate: [{id: 4}],
    toUpdate: [{id: 2}, {id: 3}],
    toDelete: [{id: 1}],
  });
});

const makeUseCase = (id, optInByDefault) => ({
  id,
  name: `Name ${id}`,
  shortDescription: `Short Description ${id}`,
  longDescription: `Long Description ${id}`,
  requiredMessage: `Required Message ${id}`,
  warningMessage: `Warning Message ${id}`,
  optInByDefault: Boolean(optInByDefault),
});

test('useCaseMessagesFromDiff', t => {
  const useCase1 = makeUseCase('1');
  const useCase2 = makeUseCase('2');
  const useCase3 = makeUseCase('3');
  const useCase4 = makeUseCase('4');

  const d = {
    toCreate: [useCase1, useCase4],
    toUpdate: [useCase2],
    toDelete: [useCase3],
  };

  const messages = useCaseMessagesFromDiff(d);

  t.deepEqual(messages, [
    {
      type: 'permissions/AddUseCase',
      value: {...useCase1, sender: undefined},
    },
    {
      type: 'permissions/AddUseCase',
      value: {...useCase4, sender: undefined},
    },
    {
      type: 'permissions/UpdateUseCase',
      value: {...useCase2, sender: undefined},
    },
    {
      type: 'permissions/RemoveUseCase',
      value: {id: '3', sender: undefined},
    },
  ]);
});

test('createMessagesForUseCases', t => {
  const current = parseCosmosUseCasesResponse(COSMOS_USE_CASES_RESPONSE);
  const draft = JSON.parse(readFileSync(`${__dirname}/draft.json`)).useCases;

  const messages = createMessagesForUseCases(current, draft);

  t.deepEqual(messages, [
    {
      type: 'permissions/AddUseCase',
      value: {
        sender: undefined,
        id: '4',
        longDescription: 'Long Description 4',
        name: 'Name 4',
        optInByDefault: true,
        requiredMessage: 'required',
        shortDescription: 'Short Description 4',
        warningMessage: 'warning',
      },
    },
    {
      type: 'permissions/UpdateUseCase',
      value: {
        sender: undefined,
        id: '1',
        longDescription: 'Long Description 1',
        name: 'Name 1',
        optInByDefault: true,
        requiredMessage: 'required',
        shortDescription: 'Short Description 1',
        warningMessage: 'warning',
      },
    },
    {
      type: 'permissions/RemoveUseCase',
      value: {
        id: '2',
        sender: undefined,
      },
    },
    {
      type: 'permissions/RemoveUseCase',
      value: {
        id: '3',
        sender: undefined,
      },
    },
  ]);
});

test('parseCosmosDataPointGroupsResponse', t => {
  const parsed = parseCosmosDataPointGroupsResponse(
    COSMOS_DATA_POINT_GROUPS_RESPONSE,
  );

  t.deepEqual(parsed, [
    {
      id: '1',
      name: 'GM ID account and vehicle information',
      description:
        'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    },
    {
      id: '2',
      name: 'GM Onstar Services information',
      description:
        'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    },
    {
      id: '3',
      name: 'Vehicle Telemetry information',
      description:
        'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    },
    {
      id: '4',
      name: 'Advertising Partner information',
      description:
        'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
    },
  ]);
});

const makeDataPointGroup = id => ({
  id,
  name: `Name ${id}`,
  description: `Description ${id}`,
});

test('dataPointGroupsMessagesFromDiff', t => {
  const dataPointGroup1 = makeDataPointGroup('1');
  const dataPointGroup2 = makeDataPointGroup('2');
  const dataPointGroup3 = makeDataPointGroup('3');
  const dataPointGroup4 = makeDataPointGroup('4');

  const d = {
    toCreate: [dataPointGroup1, dataPointGroup4],
    toUpdate: [dataPointGroup2],
    toDelete: [dataPointGroup3],
  };

  const messages = dataPointGroupMessagesFromDiff(d);

  t.deepEqual(messages, [
    {
      type: 'permissions/AddDataPointGroup',
      value: {...dataPointGroup1, sender: undefined},
    },
    {
      type: 'permissions/AddDataPointGroup',
      value: {...dataPointGroup4, sender: undefined},
    },
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {...dataPointGroup2, sender: undefined},
    },
    {
      type: 'permissions/RemoveDataPointGroup',
      value: {id: '3', sender: undefined},
    },
  ]);
});

test('createMessagesForDataPointGroups', t => {
  const current = parseCosmosDataPointGroupsResponse(
    COSMOS_DATA_POINT_GROUPS_RESPONSE,
  );
  const draft = JSON.parse(readFileSync(`${__dirname}/draft.json`))
    .dataPointGroups;

  const messages = createMessagesForDataPointGroups(current, draft);

  t.deepEqual(messages, [
    {
      type: 'permissions/AddDataPointGroup',
      value: {
        id: '5',
        name: 'Name 5',
        description: 'Description 5',
        sender: undefined,
      },
    },
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {
        id: '1',
        name: 'Name 1',
        description: 'Description 1',
        sender: undefined,
      },
    },
    {
      type: 'permissions/RemoveDataPointGroup',
      value: {id: '2', sender: undefined},
    },
    {
      type: 'permissions/RemoveDataPointGroup',
      value: {id: '3', sender: undefined},
    },
    {
      type: 'permissions/RemoveDataPointGroup',
      value: {id: '4', sender: undefined},
    },
  ]);
});

test('useCasesToUseCaseIdsXDataPointGroupIds', t => {
  const useCase1 = makeUseCase('uc1');
  const useCase2 = makeUseCase('uc2');
  const useCase3 = makeUseCase('uc3');

  useCase1.dataPointGroups = [
    makeDataPointGroup('dg1'),
    makeDataPointGroup('dg2'),
    makeDataPointGroup('dg3'),
  ];

  useCase2.dataPointGroups = [makeDataPointGroup('dg4')];

  useCase3.dataPointGroups = [
    makeDataPointGroup('dg5'),
    makeDataPointGroup('dg6'),
  ];

  const xprod = useCasesToUseCaseIdsXDataPointGroupIds([
    useCase1,
    useCase2,
    useCase3,
  ]);

  t.deepEqual(xprod, [
    ['uc1', 'dg1'],
    ['uc1', 'dg2'],
    ['uc1', 'dg3'],

    ['uc2', 'dg4'],

    ['uc3', 'dg5'],
    ['uc3', 'dg6'],
  ]);
});

test('addDataPointGroupToUseCaseMessagesForNewUseCases', t => {
  const useCase1 = makeUseCase('uc1');
  const useCase2 = makeUseCase('uc2');
  const useCase3 = makeUseCase('uc3');

  useCase1.dataPointGroups = [
    makeDataPointGroup('dg1'),
    makeDataPointGroup('dg2'),
    makeDataPointGroup('dg3'),
  ];

  useCase2.dataPointGroups = [makeDataPointGroup('dg4')];

  useCase3.dataPointGroups = [
    makeDataPointGroup('dg5'),
    makeDataPointGroup('dg6'),
  ];

  const messages = addDataPointGroupToUseCaseMessagesForNewUseCases([
    useCase1,
    useCase2,
    useCase3,
  ]);

  t.deepEqual(messages, [
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        useCaseId: 'uc1',
        dataPointGroupId: 'dg1',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        useCaseId: 'uc1',
        dataPointGroupId: 'dg2',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        useCaseId: 'uc1',
        dataPointGroupId: 'dg3',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        useCaseId: 'uc2',
        dataPointGroupId: 'dg4',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        useCaseId: 'uc3',
        dataPointGroupId: 'dg5',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        useCaseId: 'uc3',
        dataPointGroupId: 'dg6',
        sender: undefined,
      },
    },
  ]);
});

test('addDataPointGroupToUseCaseMessagesForUpdatedUseCases', t => {
  const useCase1Current = makeUseCase('uc1');
  const useCase2Current = makeUseCase('uc2');
  const useCase3Current = makeUseCase('uc3');

  const dataPointGroup1 = makeDataPointGroup('dg1');
  const dataPointGroup2 = makeDataPointGroup('dg2');
  const dataPointGroup3 = makeDataPointGroup('dg3');
  const dataPointGroup4 = makeDataPointGroup('dg4');
  const dataPointGroup5 = makeDataPointGroup('dg5');
  const dataPointGroup6 = makeDataPointGroup('dg6');

  useCase1Current.dataPointGroups = [
    dataPointGroup1,
    dataPointGroup2,
    dataPointGroup3,
  ];

  useCase2Current.dataPointGroups = [dataPointGroup4];

  useCase3Current.dataPointGroups = [dataPointGroup5, dataPointGroup6];

  const useCase1Draft = makeUseCase('uc1');
  const useCase2Draft = makeUseCase('uc2');
  const useCase3Draft = makeUseCase('uc3');

  useCase1Draft.dataPointGroups = [
    dataPointGroup1,
    dataPointGroup2,
    dataPointGroup4,
  ];

  useCase2Draft.dataPointGroups = [dataPointGroup5, dataPointGroup4];

  useCase3Draft.dataPointGroups = [dataPointGroup5, dataPointGroup6];

  const messages = addDataPointGroupToUseCaseMessagesForUpdatedUseCases(
    [useCase1Current, useCase2Current, useCase3Current],
    [useCase1Draft, useCase2Draft, useCase3Draft],
  );

  t.deepEqual(messages, [
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        useCaseId: 'uc1',
        dataPointGroupId: 'dg4',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        useCaseId: 'uc2',
        dataPointGroupId: 'dg5',
        sender: undefined,
      },
    },
    {
      type: 'permissions/RemoveDataPointGroupFromUseCase',
      value: {
        useCaseId: 'uc1',
        dataPointGroupId: 'dg3',
        sender: undefined,
      },
    },
  ]);
});

test('selectCurrentRecordsInDraft', t => {
  const useCase1Current = makeUseCase('uc1');
  const useCase2Current = makeUseCase('uc2');
  const useCase3Current = makeUseCase('uc3');

  const useCase1Draft = makeUseCase('uc1', true);
  useCase1Draft.shortDescription = 'Draft 1';

  const useCase2Draft = makeUseCase('uc2', true);
  useCase2Draft.shortDescription = 'Draft 2';

  const currentUseCasesInDraft = selectCurrentRecordsInDraft(
    [useCase1Current, useCase2Current, useCase3Current],
    [useCase1Draft, useCase2Draft],
  );

  t.deepEqual(currentUseCasesInDraft, [useCase1Current, useCase2Current]);
  t.notDeepEqual(currentUseCasesInDraft, [useCase1Draft, useCase2Draft]);
});

test('createMessagesFromDraft', t => {
  const dataPointGroup1 = makeDataPointGroup('dg1');
  const dataPointGroup2 = makeDataPointGroup('dg2');
  const dataPointGroup3 = makeDataPointGroup('dg3');
  const dataPointGroup4 = makeDataPointGroup('dg4');
  const dataPointGroup5 = makeDataPointGroup('dg5');
  const dataPointGroup6 = makeDataPointGroup('dg6');

  const useCase1Current = makeUseCase('uc1');
  const useCase2Current = makeUseCase('uc2');
  const useCase3Current = makeUseCase('uc3');

  const useCase1Draft = makeUseCase('uc1');
  const useCase3Draft = makeUseCase('uc3');
  const useCase4Draft = makeUseCase('uc4');

  useCase1Current.dataPointGroups = [dataPointGroup1, dataPointGroup2];

  useCase2Current.dataPointGroups = [dataPointGroup3];

  useCase3Current.dataPointGroups = [dataPointGroup4, dataPointGroup5];

  const current = {
    useCases: [useCase1Current, useCase2Current, useCase3Current],
    dataPointGroups: [
      dataPointGroup1,
      dataPointGroup2,
      dataPointGroup3,
      dataPointGroup4,
      dataPointGroup5,
    ],
  };

  useCase1Draft.dataPointGroups = [dataPointGroup1, dataPointGroup6];

  useCase3Draft.dataPointGroups = [dataPointGroup6];

  useCase4Draft.dataPointGroups = [dataPointGroup4, dataPointGroup5];

  const draft = {
    useCases: [useCase1Draft, useCase3Draft, useCase4Draft],
    dataPointGroups: [
      dataPointGroup1,
      dataPointGroup6,
      dataPointGroup4,
      dataPointGroup5,
    ],
  };

  const messages = createMessagesFromDraft(current, draft);

  t.deepEqual(messages, [
    {
      type: 'permissions/AddUseCase',
      value: {
        ...R.dissoc('dataPointGroups', useCase4Draft),
        sender: undefined,
      },
    },
    {
      type: 'permissions/UpdateUseCase',
      value: {
        ...R.dissoc('dataPointGroups', useCase1Draft),
        sender: undefined,
      },
    },
    {
      type: 'permissions/UpdateUseCase',
      value: {
        ...R.dissoc('dataPointGroups', useCase3Draft),
        sender: undefined,
      },
    },
    {
      type: 'permissions/RemoveUseCase',
      value: {
        id: 'uc2',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroup',
      value: {
        ...dataPointGroup6,
        sender: undefined,
      },
    },
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {
        ...dataPointGroup1,
        sender: undefined,
      },
    },
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {
        ...dataPointGroup4,
        sender: undefined,
      },
    },
    {
      type: 'permissions/UpdateDataPointGroup',
      value: {
        ...dataPointGroup5,
        sender: undefined,
      },
    },
    {
      type: 'permissions/RemoveDataPointGroup',
      value: {
        id: 'dg2',
        sender: undefined,
      },
    },
    {
      type: 'permissions/RemoveDataPointGroup',
      value: {
        id: 'dg3',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        dataPointGroupId: 'dg4',
        useCaseId: 'uc4',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        dataPointGroupId: 'dg5',
        useCaseId: 'uc4',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        dataPointGroupId: 'dg6',
        useCaseId: 'uc1',
        sender: undefined,
      },
    },
    {
      type: 'permissions/AddDataPointGroupToUseCase',
      value: {
        dataPointGroupId: 'dg6',
        useCaseId: 'uc3',
        sender: undefined,
      },
    },
    {
      type: 'permissions/RemoveDataPointGroupFromUseCase',
      value: {
        dataPointGroupId: 'dg2',
        useCaseId: 'uc1',
        sender: undefined,
      },
    },
    {
      type: 'permissions/RemoveDataPointGroupFromUseCase',
      value: {
        dataPointGroupId: 'dg4',
        useCaseId: 'uc3',
        sender: undefined,
      },
    },
    {
      type: 'permissions/RemoveDataPointGroupFromUseCase',
      value: {
        dataPointGroupId: 'dg5',
        useCaseId: 'uc3',
        sender: undefined,
      },
    },
  ]);
});

test('addSenderToMessages', t => {
  const msgsIn = [
    {
      type: 't1',
      value: {
        prop: 'p1',
        sender: undefined,
      },
    },
    {
      type: 't2',
      value: {
        prop: 'p2',
        sender: undefined,
      },
    },
    {
      type: 't3',
      value: {
        prop: 'p3',
        sender: undefined,
      },
    },
  ];

  const sender = 'me';

  const msgsOut = addSenderToMessages(msgsIn, sender);

  t.deepEqual(msgsOut, [
    {
      type: 't1',
      value: {
        prop: 'p1',
        sender,
      },
    },
    {
      type: 't2',
      value: {
        prop: 'p2',
        sender,
      },
    },
    {
      type: 't3',
      value: {
        prop: 'p3',
        sender,
      },
    },
  ]);
});
