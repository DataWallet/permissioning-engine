import {
  ACTIONS,
  USE_CASE_ACTIONS,
  STATUSES,
  USE_CASE_STATUSES,
} from '@datawallet/constants/cosmos';

export function actionToText(action) {
  switch (action.toLowerCase()) {
    case ACTIONS.DELETE:
      return 'Delete';
    case ACTIONS.DOWNLOAD:
      return 'Download';
    case ACTIONS.LOOKUP:
      return 'Categories lookup';
    case ACTIONS.DO_NOT_SELL:
      return 'Do not sell';
    case ACTIONS.RECTIFY:
      return 'Rectification';
    case USE_CASE_ACTIONS.OPT_IN:
      return 'Opt in';
    case USE_CASE_ACTIONS.OPT_OUT:
      return 'Opt out';
    default:
      return 'Unknown';
  }
}

export function actionToColor(action) {
  switch (action.toLowerCase()) {
    case ACTIONS.DELETE:
      return 'status-error';
    case ACTIONS.DOWNLOAD:
      return 'status-unknown';
    case ACTIONS.LOOKUP:
      return 'light-6';
    case ACTIONS.DO_NOT_SELL:
      return 'do-not-sell';
    case ACTIONS.RECTIFY:
      return 'status-unknown';
    case USE_CASE_ACTIONS.OPT_IN:
      return 'primary';
    case USE_CASE_ACTIONS.OPT_OUT:
      return 'status-warning';
    default:
      return 'status-unknown';
  }
}

export function statusToColor(status) {
  switch (status && status.toLowerCase()) {
    case STATUSES.NO_DATA_FOUND:
    case STATUSES.DELETED:
    case STATUSES.DOWNLOAD_READY:
    case STATUSES.ACKNOWLEDGED:
    case USE_CASE_STATUSES.OPT_IN:
    case USE_CASE_STATUSES.OPT_OUT:
      return 'status-ok';
    case STATUSES.ERROR:
      return 'status-error';
    default:
      return 'status-unknown';
  }
}

export function statusToDisplayText(status) {
  switch (status && status.toLowerCase()) {
    case STATUSES.ERROR:
      return 'Rejected';
    default:
      return status
        .replace(/[-_]/g, ' ')
        .charAt(0)
        .toUpperCase()
        .concat(status.substr(1));
  }
}

const OK_STATUSES = [
  STATUSES.NO_DATA_FOUND,
  STATUSES.DELETED,
  STATUSES.DOWNLOAD_READY,
  STATUSES.ACKNOWLEDGED,
  STATUSES.ERROR,
  USE_CASE_STATUSES.OPT_IN,
  USE_CASE_STATUSES.OPT_OUT,
].map(x => x.toLowerCase());

export function canBeOverdue(status) {
  return !OK_STATUSES.includes(status.toLowerCase());
}
