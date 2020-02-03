import * as providers from '../../providers';

export default function requiredSettingsMiddleware(providerName) {
  return function middleware(req, res, next) {
    const {body} = req;
    const {requestType} = body;
    if (!requestType) {
      throw new Error('missing requestType');
    }

    const {requiredSettings} = providers[providerName];

    requiredSettings[requestType].forEach(setting => {
      if (body[setting] === undefined) {
        throw new Error(`missing ${setting} setting`);
      }
    });

    next();
  };
}
