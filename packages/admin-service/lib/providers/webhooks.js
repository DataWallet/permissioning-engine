import jsonwebtoken from 'jsonwebtoken';
import fetch from 'node-fetch';
import {v4 as UUIDV4} from 'uuid';

import {ACTIONS} from '@datawallet/constants/cosmos';
import {DATA_UPLOAD_SERVICE_URL} from '@datawallet/constants/urls';
import {
  saveSettings as saveSettingsToDb,
  getAllByCompanyIdAndServiceName as getSettings,
} from '../models/third-party-integrations';
import {findUser} from '../models/user';
import {getAll} from '../models/data-point-groups';
import {create as createPendingRequest} from '../models/pending-requests';
import {passport} from '../config';

const {privateKey} = passport.jwt;
export const PROVIDER_NAME = 'webhooks';
export const requiredSettings = {
  [ACTIONS.DOWNLOAD]: ['url'],
  [ACTIONS.DELETE]: ['url'],
  [ACTIONS.LOOKUP]: ['url'],
  [ACTIONS.DO_NOT_SELL]: ['url'],
  [ACTIONS.PERMISSIONS]: ['url'],
  [ACTIONS.RECTIFY]: ['url'],
};

export async function saveSettings({userId, requestType, url}) {
  if (!Object.values(ACTIONS).includes(requestType)) {
    throw new Error(`Invalid action ${requestType}`);
  }
  const user = await findUser({id: userId});
  return saveSettingsToDb({
    companyId: user.companyId,
    action: requestType,
    serviceName: PROVIDER_NAME,
    settings: {
      url,
    },
  });
}

/**
 *
 * @param {{
 * action: import('@datawallet/constants/cosmos').Action
 * requestId: string
 * companyId: string
 * userId: string
 * dataPoints: import('../models/data-point-groups').DataPointGroups[]
 * lookupData?: {
 *    emails: string[]
 *    phones:[],
 *    addresses: any[]
 *    identity: {
 *      firstName: string
 *      lastName: string
 *      middleNames: string
 *    }
 * }
 * correlationId: string
 * dueDate: Date
 * }} param0
 */
async function handleRequest({
  action,
  companyId,
  requestId,
  userId,
  dataPoints,
  lookupData,
  correlationId,
  dueDate,
}) {
  const allSettings = await getSettings(companyId, 'webhooks');

  const providerSettings = allSettings.find(s => s.action === action);
  if (!providerSettings) {
    // todo what do we do?
    throw new Error('TODO: no settings found');
  }
  const {settings} = providerSettings;

  const externalId = UUIDV4();

  const commonOptions = {
    externalId,
    action,
    requestId,
    correlationId,
    userId,
    companyId,
    dataPoints,
    dueDate,
  };
  const jwtOptions = {
    algorithm: 'ES512',
  };
  const dataUploadUrl = `${DATA_UPLOAD_SERVICE_URL}/${requestId}`;

  await createPendingRequest({
    externalId,
    requestId,
    userId,
    companyId,
    correlationId,
    serviceName: 'custom',
    metadata: {
      dataPointGroupIds: dataPoints.map(x => x.id),
      lookupData,
      action,
    },
  });

  if (action === ACTIONS.LOOKUP) {
    // todo: url for all types of request is currently the same
    return fetch(settings.url, {
      method: 'post',
      headers: {
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        ...commonOptions,
        lookupData,
        dataUploadUrl,
        passthrough: jsonwebtoken.sign(commonOptions, privateKey, jwtOptions),
      }),
    });
  }

  const allDataPoints = await getAll({companyId});

  if (dataPoints.length === 1 && dataPoints[0] === '*') {
    return fetch(settings.url, {
      method: 'post',
      headers: {
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        ...commonOptions,
        dataUploadUrl: action === ACTIONS.DELETE ? undefined : dataUploadUrl,
        dataPoints: allDataPoints.map(
          ({name, dataObjectId: datawalletId, externalId: id}) => ({
            name,
            datawalletId,
            id,
          }),
        ),
        passthrough: jsonwebtoken.sign(commonOptions, privateKey, jwtOptions),
      }),
    });
  }

  return fetch(settings.url, {
    method: 'post',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      ...commonOptions,
      dataUploadUrl,
      lookupData,
      dataPoints: allDataPoints
        .filter(({id}) => dataPoints.indexOf(id) !== -1)
        .map(({name, dataObjectId}) => ({
          name,
          dataObjectId,
        })),
      passthrough: jsonwebtoken.sign(commonOptions, privateKey, jwtOptions),
    }),
  });
}

async function handlePermissionChange({
  useCaseId,
  optIn,
  companyId,
  userId,
  correlationId,
}) {
  const allSettings = await getSettings(companyId, 'webhooks');

  const providerSettings = allSettings.find(
    s => s.action === ACTIONS.PERMISSIONS,
  );
  if (!providerSettings) {
    // TODO what do we do?
    throw new Error('TODO: no settings found');
  }
  const {settings} = providerSettings;

  const externalId = UUIDV4();
  const requestId = UUIDV4();

  const payload = {
    optIn,
    useCaseId,
    correlationId,
    userId,
    companyId,
    externalId,
    requestId,
  };
  const jwtOptions = {
    algorithm: 'ES512',
  };
  return fetch(settings.url, {
    method: 'post',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      ...payload,
      passthrough: jsonwebtoken.sign(payload, privateKey, jwtOptions),
    }),
  });
}

export const getActionHandlers = () => ({
  [ACTIONS.DOWNLOAD]: handleRequest,
  [ACTIONS.DELETE]: handleRequest,
  [ACTIONS.LOOKUP]: handleRequest,
  [ACTIONS.DO_NOT_SELL]: handleRequest,
  [ACTIONS.PERMISSIONS]: handlePermissionChange,
});
