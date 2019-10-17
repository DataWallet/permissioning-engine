import test from 'ava';
import {readFileSync} from 'fs';
import {parseCosmosDataPointGroupsResponse} from '../../../lib/message-handlers/new-published-draft';

const COSMOS_DATA_POINT_GROUPS_RESPONSE = JSON.parse(
  readFileSync(`${__dirname}/cosmos-data-point-groups-response.json`),
);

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
