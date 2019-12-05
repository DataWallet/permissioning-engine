import jsonwebtoken from 'jsonwebtoken';
import fetch from 'isomorphic-fetch';
import {v4} from 'uuid';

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

async function handleRequest({
  action,
  companyId,
  requestId,
  userId,
  dataPoints,
  lookupData,
  correlationId,
}) {
  const allSettings = await getSettings(companyId, 'webhooks');

  const settings = allSettings.find(s => s.action === action);
  if (!settings) {
    // todo what do we do?
    throw new Error('TODO: no settings found');
  }

  const externalId = v4();

  const commonOptions = {
    externalId,
    action,
    requestId,
    correlationId,
    userId,
    companyId,
  };
  const jwtOptions = {
    algorithm: 'ES512',
  };
  const dataUploadUrl = `${DATA_UPLOAD_SERVICE_URL}/${requestId}`;

  await createPendingRequest({
    externalId,
    serviceName: 'custom',
    requestId,
    userId,
    companyId,
    correlationId,
    metadata: {
      action,
      dataPointGroupIds: dataPoints,
      lookupData,
    },
  });

  if (action === ACTIONS.LOOKUP) {
    // todo: url for all types of request is currently the same
    return fetch(settings.settings.url, {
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
    return fetch(settings.settings.url, {
      method: 'post',
      headers: {
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        ...commonOptions,
        dataUploadUrl: action === ACTIONS.DELETE ? undefined : dataUploadUrl,
        dataPoints: allDataPoints.map(({name, dataObjectId}) => ({
          name,
          dataObjectId,
        })),
        passthrough: jsonwebtoken.sign(commonOptions, privateKey, jwtOptions),
      }),
    });
  }

  return fetch(settings.settings.url, {
    method: 'post',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      ...commonOptions,
      dataUploadUrl,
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

  const settings = allSettings.find(s => s.action === ACTIONS.PERMISSIONS);
  if (!settings) {
    // todo what do we do?
    throw new Error('TODO: no settings found');
  }

  const externalId = v4();
  const requestId = v4();

  const commonOptions = {
    externalId,
    optIn,
    requestId,
    correlationId,
    userId,
    companyId,
  };
  const jwtOptions = {
    algorithm: 'ES512',
  };

  await createPendingRequest({
    externalId,
    serviceName: 'custom',
    requestId,
    userId,
    companyId,
    correlationId,
    action: 'permission_change',
    metadata: {
      useCaseId,
      optIn,
    },
  });

  return fetch(settings.settings.url, {
    method: 'post',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      ...commonOptions,
      passthrough: jsonwebtoken.sign(commonOptions, privateKey, jwtOptions),
    }),
  });
}

export const ACTION_HANDLERS = {
  [ACTIONS.DOWNLOAD]: handleRequest,
  [ACTIONS.DELETE]: handleRequest,
  [ACTIONS.LOOKUP]: handleRequest,
  [ACTIONS.PERMISSIONS]: handlePermissionChange,
};
