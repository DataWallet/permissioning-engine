import test from 'ava';
import {readFileSync} from 'fs';
import {parseCosmosUseCasesResponse} from '../../../lib/handlers/new-published-draft';

const COSMOS_USE_CASES_RESPONSE = JSON.parse(
  readFileSync(`${__dirname}/cosmos-use-cases-response.json`),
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
      retired: false,
      dataPointGroups: [
        {
          id: '1',
          name: 'GM ID account and vehicle information',
          description:
            'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
          externalID: 'externalID1',
          ccpaPITag: 'ccpaPITag',
        },
        {
          id: '2',
          name: 'GM Onstar Services information',
          description:
            'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
          externalID: 'externalID2',
          ccpaPITag: 'ccpaPITag',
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
      retired: false,
      dataPointGroups: [
        {
          id: '1',
          name: 'GM ID account and vehicle information',
          description:
            'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
          externalID: 'externalID1',
          ccpaPITag: 'ccpaPITag',
        },
        {
          id: '2',
          name: 'GM Onstar Services information',
          description:
            'Curabitur ut risus quis justo maximus venenatis et et mauris. Donec lacinia egestas massa. Nulla vitae consectetur ipsum.',
          externalID: 'externalID2',
          ccpaPITag: 'ccpaPITag',
        },
      ],
    },
  ];

  const parsed = parseCosmosUseCasesResponse(COSMOS_USE_CASES_RESPONSE);

  t.deepEqual(parsed, expected);
});
