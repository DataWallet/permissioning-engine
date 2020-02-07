import {ACTIONS} from '@datawallet/constants/cosmos';
import * as providers from '../../providers';

export default function requiredSettingsMiddleware(providerName) {
  return function middleware(req, res, next) {
    const {body} = req;
    const {requestType} = body;

    if (!Object.values(ACTIONS).includes(requestType)) {
      throw new Error('missing requestType');
    }

    const {requiredSettings} = providers[providerName];
    requiredSettings[requestType].forEach(setting => {
      if (!body[setting]) {
        throw new Error(`missing ${setting} setting`);
      }
    });

    next();
  };
}
