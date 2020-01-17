import {
  ACTIONS,
  USE_CASE_ACTIONS,
  STATUSES,
  USE_CASE_STATUSES,
} from '@datawallet/constants/cosmos';

export function actionToColor(action) {
  switch (action.toLowerCase()) {
    case ACTIONS.DELETE:
      return 'error';
    case ACTIONS.DOWNLOAD:
      return 'dark-2';
    case ACTIONS.LOOKUP:
      return 'light-6';
    case USE_CASE_ACTIONS.OPT_IN:
      return 'status-ok';
    case USE_CASE_ACTIONS.OPT_OUT:
      return 'alert';
    default:
      return 'status-unknown';
  }
}

export function statusToColor(status) {
  switch (status && status.toLowerCase()) {
    case STATUSES.NO_DATA_FOUND:
    case STATUSES.DELETED:
    case STATUSES.DOWNLOAD_READY:
    case USE_CASE_STATUSES.OPT_IN:
    case USE_CASE_STATUSES.OPT_OUT:
      return 'status-ok';
    case STATUSES.ERROR:
      return 'status-error';
    default:
      return 'status-unknown';
  }
}
