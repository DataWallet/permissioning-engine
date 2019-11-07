export const isStaging =
  process.env.STAGING === 'true' || process.env.REACT_APP_STAGING === 'true';

export const isLive =
  // we always want third party dependencies to be optimised
  // use STAGING environment variable to determine staging or prod
  process.env.NODE_ENV === 'production';

export const isDev = !isLive;

export const isTest = process.env.NODE_ENV === 'test';

export const isCI = process.env.CI === 'true';

export const isProduction = !isStaging && isLive;

export const releaseStage = (() => {
  if (isProduction) {
    return 'production';
  }
  if (isStaging) {
    return 'staging';
  }
  return 'development';
})();
