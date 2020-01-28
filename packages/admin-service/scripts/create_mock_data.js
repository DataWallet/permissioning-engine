// create requests and choices

import uuid from 'uuid';
import {subDays, differenceInDays} from 'date-fns';

import {STATUSES, ACTIONS} from '@datawallet/constants/cosmos';

import {
  createRequest,
  updateRequest,
  getOpenRequests,
  getAverageResolutionTime,
  getIncomingRequestsTimeline,
  getResolvedRequestsTimeline,
} from '../lib/models/user-activity';
import {getAll as getDataPointGroups} from '../lib/models/data-point-groups';

// because we need to create historical records we will just
// insert records into the respective databases instead of
// making requests that flow through the whole system.

const ACTION_STATUS = {
  [ACTIONS.DELETE]: [STATUSES.DELETED, STATUSES.ERROR],
  [ACTIONS.DOWNLOAD]: [STATUSES.DOWNLOAD_READY, STATUSES.ERROR],
  [ACTIONS.LOOKUP]: [STATUSES.DOWNLOAD_READY, STATUSES.ERROR],
  [ACTIONS.DO_NOT_SELL]: [STATUSES.ACKNOWLEDGED, STATUSES.ERROR],
};

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// returns a random entry from the array
function getRandom(array) {
  return array[getRandomInt(0, array.length - 1)];
}

const companyId = '00000000-0000-0000-0000-000000000000';
const today = new Date();

const requestCount = 1000;

async function main() {
  const dataPointGroups = await getDataPointGroups({companyId});

  const requests = Array(requestCount)
    .fill(null)
    .map(async () => {
      const externalId = uuid.v4();
      const request = {
        correlationId: uuid.v4(),
        userId: uuid.v4(),
        companyId,
        action: getRandom(Object.keys(ACTION_STATUS)),
        createdAt: subDays(today, getRandomInt(0, 365)),
        requestId: uuid.v4(),
        externalId,
        metadata: {
          serviceName: 'trello',
          ticketUrl: `http://example.com/${externalId}`,
        },
        txHash: '123456789',
      };

      if (request.action === ACTIONS.DOWNLOAD || ACTIONS.DELETE) {
        const dpgCount = getRandomInt(0, dataPointGroups.length);
        request.dataPointGroupIds = dataPointGroups
          .slice(0, dpgCount)
          .map(({id}) => id);
      }

      await createRequest(request);

      const completed = Math.random() > 0.3;
      if (completed) {
        // completed anytime after it was created up to today
        const difference = differenceInDays(request.createdAt, today);
        const update = {
          correlationId: request.correlationId,
          updatedAt: subDays(today, getRandomInt(0, difference)),
          status: getRandom(ACTION_STATUS[request.action]),
        };

        await updateRequest(update);
      }
    });
  await Promise.all(requests);

  console.log(
    'getOpenRequests',
    await getOpenRequests({
      companyId,
      range: subDays(new Date(), 30),
      type: 'delete',
    }),
  );

  console.log(
    'getAverageResolutionTime',
    await getAverageResolutionTime({companyId}),
  );

  console.log(
    'getIncomingRequestsTimeline',
    await getIncomingRequestsTimeline({
      companyId,
      type: 'delete',
      range: subDays(new Date(), 30),
    }),
  );
  console.log(
    'getResolvedRequestsTimeline',
    await getResolvedRequestsTimeline({
      companyId,
      type: 'delete',
      range: subDays(new Date(), 30),
    }),
  );
}

main().then(() => process.exit(0));
